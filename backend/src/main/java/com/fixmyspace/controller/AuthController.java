package com.fixmyspace.controller;

import com.fixmyspace.dto.Dtos.*;
import com.fixmyspace.entity.User;
import com.fixmyspace.security.JwtUtil;
import com.fixmyspace.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authManager;
    private final UserService userService;
    private final JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        User user = (User) userService.loadUserByUsername(req.getEmail());
        AuthResponse res = new AuthResponse();
        res.setToken(jwtUtil.generateToken(user));
        res.setUser(userService.toDto(user));
        return ResponseEntity.ok(res);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest req) {
        User user = userService.register(req);
        AuthResponse res = new AuthResponse();
        res.setToken(jwtUtil.generateToken(user));
        res.setUser(userService.toDto(user));
        return ResponseEntity.ok(res);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Void> forgotPassword(@RequestBody ForgotPasswordRequest req) {
        // In production: send reset email. For now, return 200.
        return ResponseEntity.ok().build();
    }
}
