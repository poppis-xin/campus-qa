package com.campusqa.portal.dto;

public record AdminDashboardResponse(
    long postCount,
    long commentCount,
    long onlineVideoCount,
    String featuredVideoTitle,
    long pendingPostCount
) {
}
