package com.ischoolmate.api.dto;

public record RegistrationResponse(
        Long studentId,
        Long parentId,
        String message
) {
}
