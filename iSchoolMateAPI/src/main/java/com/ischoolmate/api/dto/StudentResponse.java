package com.ischoolmate.api.dto;

import java.util.List;

public record StudentResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        String mobile,
        String className,
        String section,
        String address,
        List<Long> parentIds
) {
}
