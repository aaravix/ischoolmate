package com.ischoolmate.api.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StudentRegistrationRequest {

    @Valid
    @NotNull(message = "Student is required")
    private StudentDetails student;

    @Valid
    @NotNull(message = "Parent is required")
    private ParentDetails parent;
}
