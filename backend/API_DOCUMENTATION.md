# Cattle Insurance API Documentation

## Authentication Endpoints

### 1. User Login

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate a user and return user information with role-based access.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "username": "string (required, min: 3, max: 50)",
  "password": "string (required, min: 6)"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "userId": 1,
  "username": "john_farmer",
  "role": "FARMER",
  "email": "john@example.com",
  "contactNo": "1234567890",
  "token": null
}
```

**Error Response (400 Bad Request - Validation Failed):**
```json
{
  "success": false,
  "message": "Validation failed: username: Username is required, password: Password must be at least 6 characters",
  "userId": null,
  "username": null,
  "role": null,
  "email": null,
  "contactNo": null,
  "token": null
}
```

**Error Response (401 Unauthorized - Invalid Credentials):**
```json
{
  "success": false,
  "message": "Invalid credentials",
  "userId": null,
  "username": null,
  "role": null,
  "email": null,
  "contactNo": null,
  "token": null
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "message": "An error occurred during login. Please try again.",
  "userId": null,
  "username": null,
  "role": null,
  "email": null,
  "contactNo": null,
  "token": null
}
```

### 2. Session Validation

**Endpoint:** `GET /api/auth/validate`

**Description:** Validate if a user session is still active.

**Query Parameters:**
- `username` (required): The username to validate

**Example Request:**
```
GET /api/auth/validate?username=john_farmer
```

**Success Response (200 OK):**
```json
{
  "valid": true,
  "message": "Session is valid"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "valid": false,
  "message": "Invalid session"
}
```

### 3. User Logout

**Endpoint:** `POST /api/auth/logout`

**Description:** Log out a user and invalidate their session.

**Request Body:**
```json
{
  "username": "john_farmer"
}
```

**Success Response (200 OK):**
```json
{
  "message": "Logout successful"
}
```

## User Roles

The system supports three user roles:

1. **FARMER** - Regular users who can manage their cattle and policies
2. **JUNIOR_ADMIN** - Junior administrators with limited admin privileges
3. **SENIOR_ADMIN** - Senior administrators with full system access

## Demo Credentials

For testing purposes, the following hardcoded admin accounts are available:

### Junior Admin
- **Username:** `junioradmin`
- **Password:** `Junior@12345`
- **Role:** `JUNIOR_ADMIN`

### Senior Admin
- **Username:** `senioradmin`
- **Password:** `Senior@12345`
- **Role:** `SENIOR_ADMIN`

## Security Features

### Password Security
- Passwords are hashed using SHA-256 with salt
- Minimum password length: 6 characters
- Password strength validation available
- Backward compatibility with plain text passwords (not recommended)

### Input Validation
- Username: 3-50 characters, required
- Password: minimum 6 characters, required
- Case-insensitive username lookup
- SQL injection protection through parameterized queries

### Error Handling
- Comprehensive logging of authentication attempts
- Detailed error messages for development
- Generic error messages for production security
- Proper HTTP status codes

## Frontend Integration

The frontend React application should:

1. Send login requests to `/api/auth/login`
2. Store user information in localStorage
3. Include user role for routing decisions
4. Handle different error scenarios appropriately

**Example Frontend Usage:**
```javascript
const loginUser = async (username, password) => {
  try {
    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    
    const data = await response.json();
    
    if (data.success) {
      localStorage.setItem('user', JSON.stringify({
        username: data.username,
        role: data.role,
        userId: data.userId,
        email: data.email,
        contactNo: data.contactNo
      }));
      return data;
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
```

## Database Requirements

### User Table
```sql
CREATE TABLE user (
  user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  role_id BIGINT NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  contact_no VARCHAR(20),
  address_id BIGINT,
  cattle_id BIGINT,
  gender VARCHAR(10)
);
```

### User Role Table
```sql
CREATE TABLE user_role (
  role_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL
);

-- Insert default roles
INSERT INTO user_role (name) VALUES ('FARMER');
INSERT INTO user_role (name) VALUES ('JUNIOR_ADMIN');
INSERT INTO user_role (name) VALUES ('SENIOR_ADMIN');
```

## Testing

### Using cURL

**Login Test:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"junioradmin","password":"Junior@12345"}'
```

**Session Validation Test:**
```bash
curl -X GET "http://localhost:8080/api/auth/validate?username=junioradmin"
```

**Logout Test:**
```bash
curl -X POST http://localhost:8080/api/auth/logout \
  -H "Content-Type: application/json" \
  -d '{"username":"junioradmin"}'
```

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:3000` (React development server)

For production, update the `@CrossOrigin` annotation with your frontend domain. 