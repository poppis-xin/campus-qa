package com.campusqa.portal.dto;

public record SiteSettingResponse(
    Long id,
    String settingKey,
    String settingValue
) {
}
