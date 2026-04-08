package com.campusqa.portal.dto;

public record ProfileResponse(
    Long id,
    String username,
    String nickname,
    String avatarUrl,
    String role
) {
}
