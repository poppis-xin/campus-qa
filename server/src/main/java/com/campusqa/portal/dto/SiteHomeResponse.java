package com.campusqa.portal.dto;

import java.util.List;

public record SiteHomeResponse(
    String heroTitle,
    String heroSubtitle,
    String primaryButtonText,
    String secondaryButtonText,
    VideoResponse featuredVideo,
    List<PostSummaryResponse> hotPosts
) {
}
