package com.campusqa.portal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SiteSettingRequest(
    @NotBlank(message = "settingKey is required")
    @Size(max = 128, message = "settingKey max 128")
    String settingKey,
    @NotBlank(message = "settingValue is required")
    @Size(max = 3000, message = "settingValue max 3000")
    String settingValue
) {
}
