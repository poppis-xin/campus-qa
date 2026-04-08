package com.campusqa.portal.dto;

import java.util.List;

public record ApiPageResponse<T>(
    List<T> content,
    int page,
    int size,
    long totalElements
) {
}
