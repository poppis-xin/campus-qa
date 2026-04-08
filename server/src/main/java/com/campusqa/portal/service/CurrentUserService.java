package com.campusqa.portal.service;

import com.campusqa.portal.entity.UserAccount;
import com.campusqa.portal.exception.ForbiddenException;
import org.springframework.stereotype.Service;

@Service
public class CurrentUserService {

    private final AuthService authService;

    public CurrentUserService(AuthService authService) {
        this.authService = authService;
    }

    public UserAccount requireCurrentUser() {
        return authService.getCurrentUser()
            .orElseThrow(() -> new ForbiddenException("Authentication required"));
    }
}
