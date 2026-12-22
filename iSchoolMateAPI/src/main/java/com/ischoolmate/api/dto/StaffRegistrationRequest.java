package com.ischoolmate.api.dto;

import com.ischoolmate.api.enums.StaffRole;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StaffRegistrationRequest {
    private StaffRole role;
    @NotBlank private String fullName;
    @NotBlank @Email private String email;
    @NotBlank @Pattern(regexp = "\\d{10}", message = "Mobile must contain 10 digits")
    private String mobile;
    @NotBlank private String address;
    @Valid private EmergencyContactDetails emergencyContact;
}
