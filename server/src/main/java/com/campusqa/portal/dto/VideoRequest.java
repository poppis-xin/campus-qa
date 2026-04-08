package com.campusqa.portal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record VideoRequest(
    @NotBlank(message = "title is required")
    @Size(max = 128, message = "title max 128")
    String title,
    @NotBlank(message = "subtitle is required")
    @Size(max = 255, message = "subtitle max 255")
    String subtitle,
    @NotBlank(message = "description is required")
    @Size(max = 1024, message = "description max 1024")
    String description,
    @NotBlank(message = "coverUrl is required")
    String coverUrl,
    @NotBlank(message = "videoUrl is required")
    String videoUrl,
    @NotBlank(message = "demoType is required")
    String demoType,
    @NotBlank(message = "status is required")
    String status,
    @NotNull(message = "isFeatured is required")
    Boolean isFeatured,
    @NotNull(message = "sortOrder is required")
    Integer sortOrder
) {
}
