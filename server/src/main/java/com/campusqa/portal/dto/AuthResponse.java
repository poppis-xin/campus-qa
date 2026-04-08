package com.campusqa.portal.dto;

public record AuthResponse(
    String token,
    String username,
    String nickname,
    String role
) {
}
