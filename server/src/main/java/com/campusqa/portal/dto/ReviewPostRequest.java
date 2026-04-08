package com.campusqa.portal.dto;

import jakarta.validation.constraints.NotBlank;

public record ReviewPostRequest(
    @NotBlank(message = "status is required")
    String status
) {
}
