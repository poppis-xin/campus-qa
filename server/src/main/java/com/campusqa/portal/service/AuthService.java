package com.campusqa.portal.service;

import com.campusqa.portal.dto.AuthLoginRequest;
import com.campusqa.portal.dto.AuthRegisterRequest;
import com.campusqa.portal.dto.AuthResponse;
import com.campusqa.portal.entity.UserAccount;
import com.campusqa.portal.entity.UserRole;
import com.campusqa.portal.entity.UserStatus;
import com.campusqa.portal.exception.BadRequestException;
import com.campusqa.portal.exception.ForbiddenException;
import com.campusqa.portal.repository.UserAccountRepository;
import com.campusqa.portal.security.JwtService;
import java.time.Duration;
import java.time.Instant;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private static final Pattern STRONG_PASSWORD_PATTERN = Pattern.compile(
        "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z\\d]).{8,64}$"
    );
    private static final Set<String> WEAK_PASSWORDS = Set.of(
        "123456",
        "12345678",
        "password",
        "qwerty123",
        "admin123",
        "11111111",
        "123123123"
    );
    private static final int MAX_FAILED_ATTEMPTS = 5;
    private static final Duration LOCK_DURATION = Duration.ofMinutes(15);
    private static final Duration ATTEMPT_WINDOW = Duration.ofMinutes(10);

    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final ConcurrentHashMap<String, LoginAttemptState> loginAttemptMap = new ConcurrentHashMap<>();

    public AuthService(
        UserAccountRepository userAccountRepository,
        PasswordEncoder passwordEncoder,
        AuthenticationManager authenticationManager,
        JwtService jwtService
    ) {
        this.userAccountRepository = userAccountRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(AuthRegisterRequest request) {
        if (userAccountRepository.findByUsername(request.username()).isPresent()) {
            throw new BadRequestException("Username already exists");
        }
        if (userAccountRepository.findByEmail(request.email()).isPresent()) {
            throw new BadRequestException("Email already exists");
        }
        validatePasswordStrength(request.password());
        UserAccount user = new UserAccount();
        user.setUsername(request.username().trim());
        user.setEmail(request.email().trim().toLowerCase());
        user.setNickname(request.username().trim());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(UserRole.USER);
        user.setStatus(UserStatus.ACTIVE);
        userAccountRepository.save(user);
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getUsername(), user.getNickname(), user.getRole().name());
    }

    public AuthResponse login(AuthLoginRequest request) {
        String username = request.username().trim();
        validateLoginWindow(username);
        try {
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(username, request.password())
            );
        } catch (BadCredentialsException ex) {
            recordLoginFailure(username);
            throw new BadRequestException("Invalid username or password");
        }

        UserAccount user = userAccountRepository.findByUsername(username)
            .orElseThrow(() -> new BadRequestException("User not found"));
        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new ForbiddenException("User is disabled");
        }
        clearLoginFailures(username);
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getUsername(), user.getNickname(), user.getRole().name());
    }

    public AuthResponse adminLogin(AuthLoginRequest request) {
        AuthResponse response = login(request);
        if (!"ADMIN".equals(response.role())) {
            throw new ForbiddenException("Admin role required");
        }
        return response;
    }

    public Optional<UserAccount> getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            return Optional.empty();
        }
        String username = authentication.getName();
        return userAccountRepository.findByUsername(username);
    }

    private void validatePasswordStrength(String password) {
        if (password == null || password.isBlank()) {
            throw new BadRequestException("Password is required");
        }
        String normalized = password.trim();
        if (WEAK_PASSWORDS.contains(normalized.toLowerCase())) {
            throw new BadRequestException("Password is too weak");
        }
        if (!STRONG_PASSWORD_PATTERN.matcher(normalized).matches()) {
            throw new BadRequestException(
                "Password must contain uppercase, lowercase, digit and special character"
            );
        }
    }

    private void validateLoginWindow(String username) {
        LoginAttemptState state = loginAttemptMap.get(username);
        if (state == null) {
            return;
        }
        Instant now = Instant.now();
        if (state.lockUntil != null && state.lockUntil.isAfter(now)) {
            throw new ForbiddenException("Too many failed attempts. Please try later");
        }
        if (state.firstFailedAt != null && state.firstFailedAt.plus(ATTEMPT_WINDOW).isBefore(now)) {
            loginAttemptMap.remove(username);
        }
    }

    private void recordLoginFailure(String username) {
        Instant now = Instant.now();
        loginAttemptMap.compute(username, (key, current) -> {
            if (current == null || current.firstFailedAt.plus(ATTEMPT_WINDOW).isBefore(now)) {
                LoginAttemptState reset = new LoginAttemptState();
                reset.failedCount = 1;
                reset.firstFailedAt = now;
                return reset;
            }
            current.failedCount = current.failedCount + 1;
            if (current.failedCount >= MAX_FAILED_ATTEMPTS) {
                current.lockUntil = now.plus(LOCK_DURATION);
            }
            return current;
        });
    }

    private void clearLoginFailures(String username) {
        loginAttemptMap.remove(username);
    }

    private static class LoginAttemptState {
        private int failedCount;
        private Instant firstFailedAt;
        private Instant lockUntil;
    }
}
