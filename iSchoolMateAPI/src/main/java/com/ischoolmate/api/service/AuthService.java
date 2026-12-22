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

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.Locale;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final DataSource dataSource;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService, DataSource dataSource) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.dataSource = dataSource;
    }

    public LoginResponse login(LoginRequest request) {
        long start = System.nanoTime();

        try (Connection connection = dataSource.getConnection()) {

            long end = System.nanoTime();

            System.out.println("Connection Acquisition: "
                    + (end - start) / 1_000_000 + " ms");
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);
        System.out.println("Login request: " + request.getEmail() + ", " + request.getPassword());
        User user = userRepository.findByEmail(normalizedEmail)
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
        long start = System.nanoTime();
        String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new BadCredentialsException("Invalid email"));

        long dbTime = System.nanoTime();
        System.out.println("DB Time: " +
                (dbTime - start) / 1_000_000 + " ms");

        if (!user.isActive()) {
            throw new DisabledException("User account is disabled");
        }

        String generatedPassword = passwordEncoder.encode(request.getPassword());
        long bcryptTime = System.nanoTime();

        System.out.println("BCrypt Time: " +
                (bcryptTime - dbTime) / 1_000_000 + " ms");
        user.setPasswordHash(generatedPassword);
        userRepository.save(user);
        long saveTime = System.nanoTime();

        System.out.println("Save Time: " +
                (saveTime - bcryptTime) / 1_000_000 + " ms");

        System.out.println("Total Service Time: " +
                (saveTime - start) / 1_000_000 + " ms");
        return generatedPassword;
    }
}
