package proj.cattleinsurance.controller;

import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import proj.cattleinsurance.dto.LoginRequest;
import proj.cattleinsurance.dto.LoginResponse;
import proj.cattleinsurance.service.AuthService;

import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest, 
                                             BindingResult bindingResult) {
        
        logger.info("Login attempt for username: {}", loginRequest.getUsername());
        
        // Validate request data
        if (bindingResult.hasErrors()) {
            String errorMessage = bindingResult.getFieldErrors()
                    .stream()
                    .map(error -> error.getField() + ": " + error.getDefaultMessage())
                    .collect(Collectors.joining(", "));
            
            logger.warn("Login validation failed: {}", errorMessage);
            return ResponseEntity.badRequest()
                    .body(LoginResponse.failure("Validation failed: " + errorMessage));
        }

        try {
            // Authenticate user
            LoginResponse response = authService.login(loginRequest);
            
            if (response.isSuccess()) {
                logger.info("Login successful for user: {} with role: {}", 
                           response.getUsername(), response.getRole());
                return ResponseEntity.ok(response);
            } else {
                logger.warn("Login failed for username: {} - {}", 
                           loginRequest.getUsername(), response.getMessage());
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Login error for username: {}", loginRequest.getUsername(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(LoginResponse.failure("An error occurred during login. Please try again."));
        }
    }

    @GetMapping("/validate")
    public ResponseEntity<Map<String, Object>> validateSession(@RequestParam String username) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            boolean isValid = authService.isValidUser(username);
            response.put("valid", isValid);
            
            if (isValid) {
                response.put("message", "Session is valid");
                return ResponseEntity.ok(response);
            } else {
                response.put("message", "Invalid session");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
            
        } catch (Exception e) {
            logger.error("Session validation error for username: {}", username, e);
            response.put("valid", false);
            response.put("message", "Error validating session");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(@RequestBody Map<String, String> request) {
        Map<String, String> response = new HashMap<>();
        
        try {
            String username = request.get("username");
            logger.info("Logout request for username: {}", username);
            
            // In a real application, you would invalidate tokens here
            response.put("message", "Logout successful");
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Logout error", e);
            response.put("message", "Error during logout");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
} 