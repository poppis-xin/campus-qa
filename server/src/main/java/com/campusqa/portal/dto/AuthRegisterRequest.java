package com.campusqa.portal.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AuthRegisterRequest(
    @NotBlank(message = "username is required")
    @Size(min = 3, max = 64, message = "username length must be 3-64")
    String username,
    @NotBlank(message = "email is required")
    @Email(message = "email format is invalid")
    String email,
    @NotBlank(message = "password is required")
    @Size(min = 8, max = 64, message = "password length must be 8-64")
    String password
) {
}
