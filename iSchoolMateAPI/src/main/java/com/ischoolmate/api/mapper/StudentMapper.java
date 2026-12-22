package com.ischoolmate.api.mapper;

import com.ischoolmate.api.dto.StudentResponse;
import com.ischoolmate.api.entity.Student;

public class StudentMapper {

    public StudentResponse toResponse(Student student) {
        return new StudentResponse(
                student.getId(),
                student.getFirstName(),
                student.getLastName(),
                student.getEmail(),
                student.getMobile(),
                student.getClassName(),
                student.getSection(),
                student.getAddress(),
                student.getStudentParents().stream()
                        .map(link -> link.getParent().getId()).sorted().toList());
    }
}
