package com.campusqa.portal.dto;

import java.util.List;

public record PostSummaryResponse(
    Long id,
    String title,
    String excerpt,
    String category,
    List<String> tags,
    String authorName,
    String createdAt,
    int viewCount,
    int likeCount,
    int commentCount,
    String status,
    boolean isPinned
) {
}
