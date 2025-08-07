package proj.cattleinsurance.dto;

public class LoginResponse {
    
    private boolean success;
    private String message;
    private Long userId;
    private String username;
    private String role;
    private String email;
    private String contactNo;
    private String token; // For future JWT implementation
    
    // Default constructor
    public LoginResponse() {}
    
    // Constructor for successful login
    public LoginResponse(boolean success, Long userId, String username, String role, String email, String contactNo) {
        this.success = success;
        this.userId = userId;
        this.username = username;
        this.role = role;
        this.email = email;
        this.contactNo = contactNo;
        this.message = "Login successful";
    }
    
    // Constructor for failed login
    public LoginResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
    
    // Static factory methods for convenience
    public static LoginResponse success(Long userId, String username, String role, String email, String contactNo) {
        return new LoginResponse(true, userId, username, role, email, contactNo);
    }
    
    public static LoginResponse failure(String message) {
        return new LoginResponse(false, message);
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public String getUsername() {
        return username;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public String getRole() {
        return role;
    }
    
    public void setRole(String role) {
        this.role = role;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getContactNo() {
        return contactNo;
    }
    
    public void setContactNo(String contactNo) {
        this.contactNo = contactNo;
    }
    
    public String getToken() {
        return token;
    }
    
    public void setToken(String token) {
        this.token = token;
    }
} 