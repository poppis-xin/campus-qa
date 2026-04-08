package com.campusqa.portal.dto;

public record CommentResponse(
    Long id,
    String content,
    String authorName,
    String createdAt,
    String status
) {
}
