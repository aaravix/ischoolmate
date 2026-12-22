package com.ischoolmate.api.dto;

public record AuthenticatedUserResponse(Long id, String email, String fullName) {
}
