package com.ischoolmate.api.controller.auth;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ischoolmate.api.dto.LoginRequest;
import com.ischoolmate.api.dto.LoginResponse;
import com.ischoolmate.api.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/generate-password")
    public ResponseEntity<String> generatePassword(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.generatePassword(request));
    }
}
