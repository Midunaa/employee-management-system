package com.example.employee;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.validation.Valid;
import lombok.Value;
import org.springframework.data.repository.config.RepositoryNameSpaceHandler;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.web.bind.annotation.*;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;


@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class LoginController {
//    @Value("${app.jwt.secret}")
//    @Value("${app.jwt.secret}")
    private final String secret = "BasicEmployeeProjectSecretKey123456789";
//    @Value("${app.jwt.expiration}")
    private final long expiration = 3600000;
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request){
        if("admin".equals(request.getUsername()) && "admin123".equals(request.getPassword())){
            SecretKey key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
            String token= Jwts.builder().subject(request.getUsername()).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+expiration))
                    .signWith(key).compact();

            return ResponseEntity.ok(Map.of("token", token,
                    "username", "admin"));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Invalid username or password"));
    }
}
