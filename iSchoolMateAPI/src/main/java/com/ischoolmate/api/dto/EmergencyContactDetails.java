package com.ischoolmate.api.dto;

import com.ischoolmate.api.enums.Relationship;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmergencyContactDetails {
    private String contactName;
    private Relationship relationship;
    @Pattern(regexp = "\\d{10}", message = "Emergency contact mobile must contain 10 digits")
    private String mobile;
    @Email(message = "Emergency contact email must be valid")
    private String email;
}
