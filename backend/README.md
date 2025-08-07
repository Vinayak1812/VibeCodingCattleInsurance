# Cattle Insurance Backend - Spring Boot Application

## Prerequisites

Before running the application, ensure you have the following installed:

### 1. Java Development Kit (JDK) 17
- Download from: https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
- Or use OpenJDK: https://openjdk.org/projects/jdk/17/
- Verify installation: `java -version` (should show version 17.x.x)

### 2. Apache Maven
- Download from: https://maven.apache.org/download.cgi
- Follow installation guide: https://maven.apache.org/install.html
- Verify installation: `mvn -version`

### 3. MySQL Database
- Download from: https://dev.mysql.com/downloads/mysql/
- Or use MySQL Workbench for easier management
- Verify installation: `mysql --version`

## Database Setup

### 1. Start MySQL Service
```bash
# Windows (Run as Administrator)
net start mysql

# Linux/macOS
sudo systemctl start mysql
# or
sudo service mysql start
```

### 2. Create Database
```sql
-- Connect to MySQL as root
mysql -u root -p

-- Create the database
CREATE DATABASE cattle_insurance;

-- Verify database creation
SHOW DATABASES;

-- Exit MySQL
EXIT;
```

### 3. Configure Database Connection
The application is configured to use:
- **Host**: localhost
- **Port**: 3306 (default MySQL port)
- **Database**: cattle_insurance
- **Username**: root
- **Password**: root

To change these settings, edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost/cattle_insurance?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## Running the Application

### Method 1: Using Maven (Recommended)

1. **Navigate to the project directory**:
   ```bash
   cd backend/CattleInsurance
   ```

2. **Clean and install dependencies**:
   ```bash
   mvn clean install
   ```

3. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```

### Method 2: Using Java JAR

1. **Build the JAR file**:
   ```bash
   cd backend/CattleInsurance
   mvn clean package
   ```

2. **Run the JAR file**:
   ```bash
   java -jar target/CattleInsurance-0.0.1-SNAPSHOT.jar
   ```

### Method 3: Using IDE (IntelliJ IDEA, Eclipse, VS Code)

1. Import the project as a Maven project
2. Wait for dependencies to download
3. Right-click on `CattleInsuranceApplication.java`
4. Select "Run" or "Debug"

## Verify Application is Running

Once started, you should see:
- Console output showing "hello" (from the main method)
- Spring Boot banner and startup logs
- Message indicating the application is running on port 8080

**Test the application**:
- Open browser and go to: http://localhost:8080
- Or test API endpoints using tools like Postman or curl

## API Endpoints

The application provides the following REST API endpoints:

### Authentication
- **POST** `/api/auth/login` - User login
- **POST** `/api/auth/register` - User registration

### Cattle Management
- **GET** `/api/cattle` - Get all cattle
- **POST** `/api/cattle` - Add new cattle
- **PUT** `/api/cattle/{id}` - Update cattle
- **DELETE** `/api/cattle/{id}` - Delete cattle

### Policy Management
- **GET** `/api/policies` - Get all policies
- **POST** `/api/policies` - Create new policy
- **PUT** `/api/policies/{id}` - Update policy
- **DELETE** `/api/policies/{id}` - Delete policy

## Configuration Details

### Application Properties
- **Server Port**: 8080
- **Database**: MySQL 8.0+
- **JPA/Hibernate**: Auto-create/update tables
- **Logging**: DEBUG level for development

### Key Dependencies
- Spring Boot 3.5.0
- Spring Data JPA
- MySQL Connector
- Spring Web
- Testing frameworks (JUnit, TestNG, Selenium)

## Troubleshooting

### Common Issues and Solutions

#### 1. "java: error: release version 17 not supported"
- **Solution**: Ensure you have JDK 17 installed and configured in your IDE/environment
- **Check**: `java -version` and `javac -version`

#### 2. "Communications link failure" (Database connection error)
- **Solution**: 
  - Ensure MySQL service is running
  - Verify database credentials in `application.properties`
  - Check if database `cattle_insurance` exists
  - Ensure MySQL is listening on port 3306

#### 3. "Port 8080 already in use"
- **Solution**: 
  - Stop other applications using port 8080
  - Or change port in `application.properties`: `server.port=8081`

#### 4. Maven dependency issues
- **Solution**:
  ```bash
  mvn clean
  mvn dependency:resolve
  mvn install
  ```

#### 5. "Table doesn't exist" errors
- **Solution**: The application is configured with `spring.jpa.hibernate.ddl-auto=update` which should auto-create tables
- **Alternative**: Set to `create-drop` for fresh tables on each restart

### Logs and Debugging

The application includes detailed logging:
- SQL queries are logged (due to `spring.jpa.show-sql=true`)
- Hibernate SQL formatting is enabled
- Web requests are logged at DEBUG level

Check console output for detailed error messages and stack traces.

## Development Mode

For development, you can:
1. Enable auto-restart with Spring Boot DevTools
2. Use IDE debugging capabilities
3. Monitor database changes with MySQL Workbench
4. Test APIs with Postman or similar tools

## Production Deployment

For production deployment:
1. Change logging levels to WARN or ERROR
2. Use environment-specific `application.properties`
3. Secure database credentials
4. Configure proper SSL/TLS
5. Set up proper error handling and monitoring

## Support

If you encounter issues:
1. Check the console logs for error messages
2. Verify all prerequisites are installed correctly
3. Ensure database is running and accessible
4. Review the troubleshooting section above 