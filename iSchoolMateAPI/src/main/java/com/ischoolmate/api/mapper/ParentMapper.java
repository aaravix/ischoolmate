package com.ischoolmate.api.mapper;

import com.ischoolmate.api.dto.ParentResponse;
import com.ischoolmate.api.entity.Parent;

public class ParentMapper {

    public ParentResponse toResponse(Parent parent) {
        return new ParentResponse(
                parent.getId(),
                parent.getFatherName(),
                parent.getMotherName(),
                parent.getEmail(),
                parent.getMobile(),
                parent.getRelationship(),
                parent.getStudentParents().stream()
                        .map(link -> link.getStudent().getId()).sorted().toList());
    }
}
