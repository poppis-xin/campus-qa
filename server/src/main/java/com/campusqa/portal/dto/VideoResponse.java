package com.campusqa.portal.dto;

public record VideoResponse(
    Long id,
    String title,
    String subtitle,
    String description,
    String coverUrl,
    String videoUrl,
    String demoType,
    String status,
    boolean isFeatured,
    Integer sortOrder,
    String updatedAt
) {
}
