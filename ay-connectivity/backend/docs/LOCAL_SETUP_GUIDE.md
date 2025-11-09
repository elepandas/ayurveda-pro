# Local Setup Guide - Ayurveda Wellness Center

## 📋 Prerequisites

Before setting up the project locally, ensure you have the following installed:

### Required Software
- **Java Development Kit (JDK) 8 or higher**
  - Download from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://openjdk.org/)
  - Verify: `java -version` and `javac -version`

- **Apache Maven 3.6 or higher**
  - Download from [Maven Official Site](https://maven.apache.org/download.cgi)
  - Verify: `mvn -version`

- **PostgreSQL 12 or higher**
  - Download from [PostgreSQL Official Site](https://www.postgresql.org/download/)
  - Verify: `psql --version`

- **Git**
  - Download from [Git Official Site](https://git-scm.com/downloads)
  - Verify: `git --version`

### Optional Tools
- **IDE**: IntelliJ IDEA, Eclipse, or VS Code
- **Database Client**: pgAdmin, DBeaver, or similar
- **API Testing**: Postman or curl

---

## 🚀 Step-by-Step Setup

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the backend directory
cd ay-connectivity/backend
```

### Step 2: Database Setup

#### 2.1 Start PostgreSQL Service

**Windows:**
```bash
# Start PostgreSQL service
net start postgresql-x64-12

# Or use Services.msc to start PostgreSQL service
```

**macOS:**
```bash
# Using Homebrew
brew services start postgresql

# Or manually
pg_ctl -D /usr/local/var/postgres start
```

**Linux:**
```bash
# Ubuntu/Debian
sudo systemctl start postgresql
sudo systemctl enable postgresql

# CentOS/RHEL
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### 2.2 Create Database and User

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# In PostgreSQL prompt, run:
```

```sql
-- Create the database
CREATE DATABASE ayurveda_db;

-- Create a dedicated user (optional but recommended)
CREATE USER ayurveda_user WITH PASSWORD 'ayurveda_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ayurveda_db TO ayurveda_user;

-- Exit PostgreSQL
\q
```

#### 2.3 Initialize Database Schema

```bash
# Run the schema creation script
psql -U postgres -d ayurveda_db -f src/main/resources/schema.sql

# Verify tables were created
psql -U postgres -d ayurveda_db -c "\dt"
```

### Step 3: Configure Application

#### 3.1 Update Database Configuration

Edit `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/ayurveda_db
spring.datasource.username=postgres
spring.datasource.password=your_password_here
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Server Configuration
server.port=8080

# Optional: Initialize schema on startup
spring.sql.init.mode=always
spring.sql.init.schema-locations=classpath:schema.sql
```

#### 3.2 Environment-Specific Configuration (Optional)

Create `application-dev.properties` for development:

```properties
# Development-specific settings
spring.jpa.show-sql=true
logging.level.com.ayurveda=DEBUG
logging.level.org.springframework.web=DEBUG
```

### Step 4: Build and Run the Application

#### 4.1 Build the Project

```bash
# Clean and compile
mvn clean compile

# Run tests (if any)
mvn test

# Package the application
mvn clean package
```

#### 4.2 Run the Application

**Option 1: Using Maven Spring Boot Plugin**
```bash
mvn spring-boot:run
```

**Option 2: Using Java JAR**
```bash
java -jar target/ay-connectivity-backend-1.0.0.jar
```

**Option 3: Using IDE**
- Open the project in your IDE
- Run the `AyurvedaApplication.java` main class

### Step 5: Verify Installation

#### 5.1 Check Application Status

```bash
# Check if application is running
curl http://localhost:8080/api/products

# Should return an empty array or sample products
```

#### 5.2 Access the Application

- **Frontend**: http://localhost:8080
- **API Base**: http://localhost:8080/api
- **Admin Panel**: http://localhost:8080/admin/

#### 5.3 Test API Endpoints

```bash
# Get all products
curl -X GET http://localhost:8080/api/products

# Get all blog posts
curl -X GET http://localhost:8080/api/blog-posts

# Get all bookings
curl -X GET http://localhost:8080/api/bookings

# Get page settings
curl -X GET http://localhost:8080/api/page-settings
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Issue 1: Database Connection Failed
**Error**: `Connection to localhost:5432 refused`

**Solutions**:
1. Ensure PostgreSQL service is running
2. Check if port 5432 is available: `netstat -an | grep 5432`
3. Verify database credentials in `application.properties`
4. Check PostgreSQL logs for errors

#### Issue 2: Port 8080 Already in Use
**Error**: `Port 8080 was already in use`

**Solutions**:
1. Kill process using port 8080: `netstat -ano | findstr :8080` (Windows)
2. Change port in `application.properties`: `server.port=8081`
3. Use different port: `mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8081`

#### Issue 3: Maven Build Failures
**Error**: Various Maven-related errors

**Solutions**:
1. Clear Maven cache: `mvn clean`
2. Update dependencies: `mvn dependency:resolve`
3. Check Java version compatibility
4. Verify Maven settings and repository access

#### Issue 4: Schema Creation Issues
**Error**: Table creation or constraint errors

**Solutions**:
1. Drop and recreate database:
   ```sql
   DROP DATABASE IF EXISTS ayurveda_db;
   CREATE DATABASE ayurveda_db;
   ```
2. Run schema script manually
3. Check PostgreSQL user permissions

#### Issue 5: Frontend Not Loading
**Error**: 404 errors for static resources

**Solutions**:
1. Verify static files are in `src/main/resources/static/`
2. Check Spring Boot static resource configuration
3. Clear browser cache
4. Verify application is running on correct port

---

## 🛠️ Development Setup

### IDE Configuration

#### IntelliJ IDEA
1. Import project as Maven project
2. Set Project SDK to Java 8+
3. Enable annotation processing
4. Configure database connection in Database tool window

#### Eclipse
1. Import as Existing Maven Project
2. Configure Java Build Path
3. Install Spring Tools Suite (STS) plugin
4. Configure database connection

#### VS Code
1. Install Java Extension Pack
2. Install Spring Boot Extension Pack
3. Configure Java runtime
4. Use integrated terminal for Maven commands

### Database Management

#### Using pgAdmin
1. Connect to PostgreSQL server
2. Navigate to ayurveda_db database
3. Use Query Tool for SQL operations
4. Monitor query performance

#### Using Command Line
```bash
# Connect to database
psql -U postgres -d ayurveda_db

# List tables
\dt

# Describe table structure
\d table_name

# View table data
SELECT * FROM products LIMIT 10;
```

---

## 📊 Monitoring and Logs

### Application Logs
```bash
# View logs in real-time
tail -f logs/application.log

# Search for specific errors
grep "ERROR" logs/application.log

# View SQL queries (if enabled)
grep "Hibernate:" logs/application.log
```

### Database Monitoring
```sql
-- Check active connections
SELECT * FROM pg_stat_activity WHERE datname = 'ayurveda_db';

-- Monitor query performance
SELECT query, mean_time, calls FROM pg_stat_statements ORDER BY mean_time DESC LIMIT 10;

-- Check database size
SELECT pg_size_pretty(pg_database_size('ayurveda_db'));
```

---

## 🚀 Production Deployment Preparation

### Configuration Changes
1. Update database credentials
2. Set `spring.jpa.hibernate.ddl-auto=validate`
3. Disable SQL logging: `spring.jpa.show-sql=false`
4. Configure proper CORS origins
5. Set up SSL/HTTPS configuration

### Performance Optimization
1. Configure connection pooling
2. Set up database indexes
3. Enable compression
4. Configure caching (if needed)

### Security Hardening
1. Remove default credentials
2. Implement authentication
3. Set up rate limiting
4. Configure firewall rules
5. Enable audit logging

---

## 📝 Next Steps

After successful local setup:

1. **Explore the API**: Use the API documentation to test endpoints
2. **Customize Configuration**: Modify settings for your environment
3. **Add Sample Data**: Create test products, blog posts, and bookings
4. **Frontend Customization**: Modify HTML/CSS/JS files in static resources
5. **Database Optimization**: Add indexes and optimize queries
6. **Security Implementation**: Add authentication and authorization
7. **Testing**: Write unit and integration tests
8. **Documentation**: Update documentation for your specific setup

---

## 🆘 Getting Help

### Resources
- **Spring Boot Documentation**: https://spring.io/projects/spring-boot
- **PostgreSQL Documentation**: https://www.postgresql.org/docs/
- **Maven Documentation**: https://maven.apache.org/guides/

### Support Channels
- Check application logs for detailed error messages
- Review database logs for connection issues
- Use IDE debugging tools for code issues
- Consult Stack Overflow for common problems

### Project Structure Reference
```
backend/
├── src/main/java/com/ayurveda/
│   ├── config/          # Configuration classes
│   ├── controller/      # REST API controllers
│   ├── entity/          # JPA entities
│   ├── repository/      # Data repositories
│   ├── service/         # Business logic services
│   └── AyurvedaApplication.java
├── src/main/resources/
│   ├── static/          # Frontend assets (HTML, CSS, JS)
│   ├── application.properties
│   └── schema.sql       # Database schema
├── docs/                # Documentation files
├── target/              # Build output
└── pom.xml             # Maven configuration
```