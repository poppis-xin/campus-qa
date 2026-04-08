package com.campusqa.portal.dto;

import java.util.List;

public record PostDetailResponse(
    Long id,
    String title,
    String content,
    String category,
    List<String> tags,
    String authorName,
    String createdAt,
    int viewCount,
    int likeCount,
    int commentCount,
    String status,
    List<CommentResponse> comments
) {
}
