package com.campusqa.portal.dto;

import java.util.List;

public record SiteAboutResponse(
    String title,
    String summary,
    List<String> scenarios,
    List<String> stack
) {
}
