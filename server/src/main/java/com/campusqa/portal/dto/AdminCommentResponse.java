package com.campusqa.portal.dto;

public record AdminCommentResponse(
    Long id,
    Long postId,
    String postTitle,
    String authorName,
    String content,
    String status,
    String createdAt
) {
}
