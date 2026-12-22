package com.ischoolmate.api.dto;

import java.util.List;

import com.ischoolmate.api.enums.Relationship;

public record ParentResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        String mobile,
        Relationship relationship,
        List<Long> studentIds
) {
}
