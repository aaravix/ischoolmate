package com.ischoolmate.api.dto;

import com.ischoolmate.api.enums.Relationship;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ParentDetails {
    @NotBlank private String fatherName;
    @NotBlank private String motherName;

    @NotBlank @Email private String email;
    @NotBlank @Pattern(regexp = "\\d{10}", message = "Mobile must contain 10 digits")
    private String mobile;
    @NotNull private Relationship relationship;
}
