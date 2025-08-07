package proj.cattleinsurance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import proj.cattleinsurance.dto.LoginRequest;
import proj.cattleinsurance.dto.LoginResponse;
import proj.cattleinsurance.entity.User;
import proj.cattleinsurance.entity.UserRole;
import proj.cattleinsurance.repository.UserRepository;
import proj.cattleinsurance.repository.UserRoleRepository;
import proj.cattleinsurance.util.PasswordUtil;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserRoleRepository userRoleRepository;

    public LoginResponse login(LoginRequest loginRequest) {
        String username = loginRequest.getUsername().trim().toLowerCase();
        String password = loginRequest.getPassword();

        // Check for hardcoded admin credentials (for demo purposes)
        LoginResponse adminResponse = checkAdminCredentials(username, password);
        if (adminResponse != null) {
            return adminResponse;
        }

        // Check regular user login
        User user = userRepository.findByUsername(username);
        if (user == null) {
            return LoginResponse.failure("User not found");
        }

        // Validate password
        if (!validatePassword(password, user.getPasswordHash())) {
            return LoginResponse.failure("Invalid credentials");
        }

        // Get user role
        UserRole role = userRoleRepository.findById(user.getRoleId()).orElse(null);
        String roleName = role != null ? role.getName() : "FARMER";

        // Return successful login response
        return LoginResponse.success(
            user.getUserId(),
            user.getUsername(),
            roleName,
            user.getEmail(),
            user.getContactNo()
        );
    }

    private LoginResponse checkAdminCredentials(String username, String password) {
        // Junior Admin check
        if ("junioradmin".equals(username) && "Junior@12345".equals(password)) {
            return LoginResponse.success(2L, "juniorAdmin", "JUNIOR_ADMIN", "junior@admin.com", "1234567890");
        }
        
        // Senior Admin check
        if ("senioradmin".equals(username) && "Senior@12345".equals(password)) {
            return LoginResponse.success(3L, "seniorAdmin", "SENIOR_ADMIN", "senior@admin.com", "0987654321");
        }
        
        return null;
    }

    private boolean validatePassword(String rawPassword, String hashedPassword) {
        // For now, we'll do simple string comparison
        // In production, you should use proper password hashing (BCrypt, Argon2, etc.)
        
        // Check if password is already hashed (starts with common hash prefixes)
        if (hashedPassword.startsWith("$2a$") || hashedPassword.startsWith("$2b$") || 
            hashedPassword.startsWith("$argon2")) {
            // Use BCrypt or other hashing algorithm
            return PasswordUtil.checkPassword(rawPassword, hashedPassword);
        } else {
            // For backward compatibility with plain text passwords (not recommended)
            return rawPassword.equals(hashedPassword);
        }
    }

    public boolean isValidUser(String username) {
        return userRepository.findByUsername(username.trim().toLowerCase()) != null;
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username.trim().toLowerCase());
    }
} 