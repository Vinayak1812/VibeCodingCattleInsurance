package proj.cattleinsurance.util;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

public class PasswordUtil {
    
    private static final String SALT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    private static final int SALT_LENGTH = 16;
    
    /**
     * Hash a password with salt using SHA-256
     * @param password The plain text password
     * @return The salted and hashed password
     */
    public static String hashPassword(String password) {
        try {
            String salt = generateSalt();
            String saltedPassword = salt + password;
            
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hashedBytes = md.digest(saltedPassword.getBytes());
            
            String hashedPassword = Base64.getEncoder().encodeToString(hashedBytes);
            return salt + ":" + hashedPassword;
            
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error hashing password", e);
        }
    }
    
    /**
     * Check if a plain text password matches a hashed password
     * @param password The plain text password
     * @param hashedPassword The hashed password (salt:hash format)
     * @return true if passwords match
     */
    public static boolean checkPassword(String password, String hashedPassword) {
        try {
            // For simple passwords (backward compatibility)
            if (!hashedPassword.contains(":")) {
                return password.equals(hashedPassword);
            }
            
            String[] parts = hashedPassword.split(":");
            if (parts.length != 2) {
                return false;
            }
            
            String salt = parts[0];
            String hash = parts[1];
            
            String saltedPassword = salt + password;
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hashedBytes = md.digest(saltedPassword.getBytes());
            String newHash = Base64.getEncoder().encodeToString(hashedBytes);
            
            return hash.equals(newHash);
            
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error checking password", e);
        }
    }
    
    /**
     * Generate a random salt
     * @return A random salt string
     */
    private static String generateSalt() {
        SecureRandom random = new SecureRandom();
        StringBuilder salt = new StringBuilder(SALT_LENGTH);
        
        for (int i = 0; i < SALT_LENGTH; i++) {
            int index = random.nextInt(SALT_CHARS.length());
            salt.append(SALT_CHARS.charAt(index));
        }
        
        return salt.toString();
    }
    
    /**
     * Validate password strength
     * @param password The password to validate
     * @return true if password meets criteria
     */
    public static boolean isValidPassword(String password) {
        if (password == null || password.length() < 6) {
            return false;
        }
        
        boolean hasUpper = false;
        boolean hasLower = false;
        boolean hasDigit = false;
        boolean hasSpecial = false;
        
        for (char c : password.toCharArray()) {
            if (Character.isUpperCase(c)) hasUpper = true;
            else if (Character.isLowerCase(c)) hasLower = true;
            else if (Character.isDigit(c)) hasDigit = true;
            else if (!Character.isLetterOrDigit(c)) hasSpecial = true;
        }
        
        // Require at least 3 of 4 character types for flexibility
        int score = 0;
        if (hasUpper) score++;
        if (hasLower) score++;
        if (hasDigit) score++;
        if (hasSpecial) score++;
        
        return score >= 3;
    }
} 