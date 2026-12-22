package com.ischoolmate.api.service;

import com.ischoolmate.api.config.PasswordConfig;
import jakarta.validation.Valid;
import org.jspecify.annotations.Nullable;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ischoolmate.api.dto.AuthenticatedUserResponse;
import com.ischoolmate.api.dto.LoginRequest;
import com.ischoolmate.api.dto.LoginResponse;
import com.ischoolmate.api.entity.User;
import com.ischoolmate.api.repository.UserRepository;
import com.ischoolmate.api.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {
        System.out.println("Login request: " + request.getEmail() + ", " + request.getPassword());
        User user = userRepository.findByEmailIgnoreCase(request.getEmail().trim())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!user.isActive()) {
            throw new DisabledException("User account is disabled");
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);
        //user.setFullName(user.getFirstName() + " " + user.getLastName());
        AuthenticatedUserResponse userResponse =
                new AuthenticatedUserResponse(user.getId(), user.getEmail(), user.getFullName());
        return new LoginResponse(token, "Bearer", jwtService.getExpirationSeconds(), userResponse);
    }

    public @Nullable String generatePassword(@Valid LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.getEmail().trim())
                .orElseThrow(() -> new BadCredentialsException("Invalid email"));

        if (!user.isActive()) {
            throw new DisabledException("User account is disabled");
        }

        String generatedPassword = passwordEncoder.encode(request.getPassword());
        user.setPasswordHash(generatedPassword);
        userRepository.save(user);

        return generatedPassword;
    }
}
