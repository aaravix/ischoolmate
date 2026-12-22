package com.ischoolmate.api.controller.registrations;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ischoolmate.api.dto.RegistrationResponse;
import com.ischoolmate.api.dto.RegistrationIdResponse;
import com.ischoolmate.api.dto.StaffRegistrationRequest;
import com.ischoolmate.api.dto.StudentRegistrationRequest;
import com.ischoolmate.api.service.RegistrationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping("/student")
    public ResponseEntity<RegistrationResponse> registerStudent(
            @Valid @RequestBody StudentRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerStudent(request));
    }

    @PostMapping("/teacher")
    public ResponseEntity<RegistrationIdResponse> registerTeacher(
            @Valid @RequestBody StaffRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerTeacher(request));
    }

    @PostMapping("/staff")
    public ResponseEntity<RegistrationIdResponse> registerStaff(
            @Valid @RequestBody StaffRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerStaff(request));
    }

}
