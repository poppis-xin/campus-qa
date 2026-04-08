package com.campusqa.portal.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public record PostCreateRequest(
    @NotBlank(message = "title is required")
    @Size(max = 255, message = "title max 255")
    String title,
    @NotBlank(message = "content is required")
    @Size(max = 5000, message = "content max 5000")
    String content,
    @NotBlank(message = "category is required")
    @Size(max = 64, message = "category max 64")
    String category,
    List<String> tags
) {
}
