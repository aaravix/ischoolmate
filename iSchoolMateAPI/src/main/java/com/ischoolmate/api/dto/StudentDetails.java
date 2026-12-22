package com.ischoolmate.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StudentDetails {
    @NotBlank private String firstName;
    @NotBlank private String lastName;
    @NotBlank @Email private String email;
    @NotBlank @Pattern(regexp = "\\d{10}", message = "Mobile must contain 10 digits")
    private String mobile;
    @NotBlank private String className;
    @NotBlank private String section;
    @NotBlank private String address;
}
