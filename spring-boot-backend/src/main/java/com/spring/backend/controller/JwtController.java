package com.spring.backend.controller;

import com.spring.backend.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/developer")
@CrossOrigin("*")
public class JwtController {

    @Autowired
    private JwtUtil jwtUtil;

    // Inner class for login request
    public static class AuthRequest {
        public String username;
        public String password;
    }

    // Inner class for token response
    public static class AuthResponse {
        public String token;
        public AuthResponse(String token) {
            this.token = token;
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
        // Simple hardcoded check for demonstration
        if ("admin".equals(authRequest.username) && "password".equals(authRequest.password)) {
            String token = jwtUtil.generateToken(authRequest.username);
            return ResponseEntity.ok(new AuthResponse(token));
        }
        return ResponseEntity.status(401).body("Invalid credentials. Use admin/password.");
    }

    @GetMapping("/demo-jwt")
    public ResponseEntity<?> demoJwt(@RequestHeader(value="Authorization", required=false) String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("Missing or invalid Authorization header");
        }
        
        String token = authHeader.substring(7);
        if (jwtUtil.validateToken(token)) {
            String username = jwtUtil.extractUsername(token);
            return ResponseEntity.ok("JWT is valid! Welcome, " + username + ". You have successfully authenticated using a JSON Web Token.");
        } else {
            return ResponseEntity.status(401).body("Invalid or expired JWT token.");
        }
    }
}
