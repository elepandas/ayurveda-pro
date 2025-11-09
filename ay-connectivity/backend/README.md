# Ayurveda Wellness Center - Backend API

A comprehensive **monolithic Spring Boot 2.7.18** application for managing an Ayurveda wellness center with features for blog management, appointment bookings, product catalog, and order processing. Built with **Java 8**, **PostgreSQL**, and **Maven** with embedded frontend serving.

## 📋 Prerequisites

Before setting up the project, ensure you have:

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

## 🚀 Complete Local Setup Guide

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
```

In PostgreSQL prompt, run:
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

Update `src/main/resources/application.properties`:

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

## 📁 Project Structure

```
backend/
├── src/main/java/com/ayurveda/
│   ├── config/          # Configuration classes
│   │   ├── CorsConfig.java
│   │   └── WebConfig.java
│   ├── controller/      # REST API controllers
│   │   ├── BlogPostController.java
│   │   ├── BookingController.java
│   │   ├── CommentController.java
│   │   ├── OrderController.java
│   │   ├── PageSettingsController.java
│   │   └── ProductController.java
│   ├── entity/          # JPA entities
│   │   ├── BlogPost.java
│   │   ├── Booking.java
│   │   ├── Comment.java
│   │   ├── Order.java
│   │   ├── PageSettings.java
│   │   └── Product.java
│   ├── repository/      # Data repositories
│   │   ├── BlogPostRepository.java
│   │   ├── BookingRepository.java
│   │   ├── CommentRepository.java
│   │   ├── OrderRepository.java
│   │   ├── PageSettingsRepository.java
│   │   └── ProductRepository.java
│   ├── service/         # Business logic services
│   │   └── DataInitializationService.java
│   └── AyurvedaApplication.java
├── src/main/resources/
│   ├── static/          # Frontend assets (HTML, CSS, JS)
│   │   ├── admin/       # Admin panel pages
│   │   ├── css/         # Stylesheets
│   │   ├── js/          # JavaScript files
│   │   ├── pages/       # Public pages
│   │   ├── public/      # Images and assets
│   │   └── index.html   # Main page
│   ├── application.properties
│   └── schema.sql       # Database schema
├── docs/                # Documentation files
│   ├── API_DOCUMENTATION.md
│   ├── DESIGN_DOCUMENT.md
│   ├── FLOW_DIAGRAMS.md
│   └── LOCAL_SETUP_GUIDE.md
├── target/              # Build output
└── pom.xml             # Maven configuration
```

## ⚡ Quick Start Summary

**For experienced developers, here's the minimal setup:**

```bash
# 1. Clone and navigate
git clone <repository-url>
cd ay-connectivity/backend

# 2. Setup database (PostgreSQL required)
psql -U postgres -c "CREATE DATABASE ayurveda_db;"
psql -U postgres -d ayurveda_db -f src/main/resources/schema.sql

# 3. Configure application.properties with your DB credentials
# Update: spring.datasource.username and spring.datasource.password

# 4. Run application (Java 8+, Maven 3.6+ required)
mvn spring-boot:run

# 5. Access application
# Frontend: http://localhost:8080
# API: http://localhost:8080/api
# Admin: http://localhost:8080/admin/
```

**Tech Stack**: Java 8 + Spring Boot 2.7.18 + PostgreSQL + Maven + HTML/CSS/JS

## 🔧 Configuration

### Database Configuration
```properties
# PostgreSQL Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/ayurveda_db
spring.datasource.username=postgres
spring.datasource.password=password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

### Server Configuration
```properties
# Server Configuration
server.port=8080
```

### Environment-Specific Configuration

Create `application-dev.properties` for development:
```properties
# Development-specific settings
spring.jpa.show-sql=true
logging.level.com.ayurveda=DEBUG
logging.level.org.springframework.web=DEBUG
```

Create `application-prod.properties` for production:
```properties
# Production-specific settings
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
logging.level.com.ayurveda=INFO
```

## 🛠️ Complete Tech Stack & Versions

### **Backend Framework**
- **Spring Boot**: 2.7.18
- **Java**: 8 (source & target)
- **Maven**: 3.6+ (build tool)
- **Server**: Embedded Tomcat
- **Port**: 8080 (default)

### **Spring Boot Dependencies**
- **Spring Boot Starter Web**: 2.7.18 (REST API)
- **Spring Boot Starter Data JPA**: 2.7.18 (Database ORM)
- **Spring Boot Starter Validation**: 2.7.18 (Input validation)
- **PostgreSQL Driver**: Runtime scope (latest compatible)

### **Database**
- **PostgreSQL**: 12+ (recommended)
- **Hibernate/JPA**: Included with Spring Boot 2.7.18
- **Connection Pool**: HikariCP (Spring Boot default)

### **Frontend**
- **HTML5**: Static pages
- **CSS3**: Custom styling with responsive design
- **JavaScript (ES6)**: Client-side functionality
- **No Framework**: Vanilla JS (no React/Angular/Vue)

### **Architecture Patterns**
- **MVC Pattern**: Model-View-Controller
- **Repository Pattern**: Data access abstraction
- **RESTful API**: HTTP-based services
- **Monolithic Architecture**: Single deployable unit

### **Key Features**
- **6 REST API Modules**: Blog, Products, Orders, Bookings, Comments, Settings
- **JPA Entities**: Automatic table creation and management
- **CORS Configuration**: Cross-origin request support
- **Static File Serving**: Frontend assets served by Spring Boot
- **UUID Primary Keys**: All entities use UUID strings
- **Automatic Timestamps**: Created/updated timestamps
- **JSON Data Exchange**: Request/response format

### **Technology Stack Summary**
```
Java 8 + Spring Boot 2.7.18 + PostgreSQL + Maven
├── Backend: Spring Boot REST API
├── Frontend: Static HTML/CSS/JS
├── Database: PostgreSQL with JPA/Hibernate
└── Build: Maven with embedded Tomcat
```

### **High-Level Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Browser   │    │  Spring Boot    │    │   PostgreSQL    │
│   (Frontend)    │◄──►│   Application   │◄──►│    Database     │
│  HTML/CSS/JS    │    │   (Backend)     │    │   (Database)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **Core Components**

- **Controllers**: Handle HTTP requests and responses (6 REST controllers)
- **Services**: Business logic and data processing
- **Repositories**: Data access layer using Spring Data JPA
- **Entities**: JPA entities representing database tables (6 main entities)
- **Configuration**: CORS, Web, and application settings

### **Project Type**
- **Monolithic Spring Boot Application** with embedded frontend serving
- **Single JAR Deployment** with all components included
- **Embedded Database Connection** with PostgreSQL
- **Static Resource Serving** for HTML/CSS/JS files

## 📊 Database Schema & Entities

The application uses **6 main JPA entities** with PostgreSQL:

### **Core Entities**

1. **BlogPost** (`blog_posts` table)
   - **Purpose**: Content management system
   - **Features**: Draft/Published status, featured images, timestamps
   - **Relationships**: One-to-many with Comments
   - **Key Fields**: id, title, content, author, status, featuredImage

2. **Product** (`products` table)
   - **Purpose**: Product catalog management
   - **Features**: Inventory tracking, categories, pricing
   - **Relationships**: Referenced in Order items
   - **Key Fields**: id, name, price, stock, category, imageUrl

3. **Booking** (`bookings` table)
   - **Purpose**: Appointment scheduling system
   - **Features**: Service selection, patient information, status tracking
   - **Relationships**: Standalone entity
   - **Key Fields**: id, name, email, service, date, time, status

4. **Order** (`orders` table)
   - **Purpose**: E-commerce order management
   - **Features**: Customer details, order items (JSON), status workflow
   - **Relationships**: References Products through JSON structure
   - **Key Fields**: id, customerName, orderItems, totalAmount, status

5. **Comment** (`comments` table)
   - **Purpose**: Blog engagement and moderation
   - **Features**: Approval workflow, spam protection
   - **Relationships**: Many-to-one with BlogPost
   - **Key Fields**: id, blogPostId, authorName, content, status

6. **PageSettings** (`page_settings` table)
   - **Purpose**: Dynamic page configuration
   - **Features**: Enable/disable pages, SEO metadata
   - **Relationships**: Standalone configuration entity
   - **Key Fields**: pageName, enabled, title, description

### **Database Features**
- **Primary Keys**: UUID strings for all entities
- **Automatic Timestamps**: Created/updated tracking
- **Constraints**: NOT NULL on required fields
- **Indexes**: Performance optimization on frequently queried fields
- **Data Types**: TEXT for content, DECIMAL for prices, BOOLEAN for flags

### **Entity Relationship Diagram**

```
┌─────────────┐     ┌─────────────┐
│ BlogPost    │────►│ Comment     │
│ - id (PK)   │ 1:N │ - id (PK)   │
│ - title     │     │ - blogPostId│
│ - content   │     │ - authorName│
│ - author    │     │ - content   │
│ - status    │     │ - status    │
│ - createdAt │     │ - createdAt │
└─────────────┘     └─────────────┘

┌─────────────┐     ┌─────────────┐
│ Product     │     │ Order       │
│ - id (PK)   │     │ - id (PK)   │
│ - name      │     │ - customer* │
│ - price     │     │ - orderItems│
│ - stock     │     │ - status    │
│ - category  │     │ - total     │
│ - createdAt │     │ - createdAt │
└─────────────┘     └─────────────┘

┌─────────────┐     ┌─────────────┐
│ Booking     │     │PageSettings │
│ - id (PK)   │     │ - pageName  │
│ - name      │     │ - enabled   │
│ - service   │     │ - title     │
│ - date/time │     │ - description│
│ - status    │     └─────────────┘
│ - createdAt │
└─────────────┘
```

### **JPA/Hibernate Configuration**
- **DDL Auto**: `update` (automatically creates/updates tables)
- **SQL Logging**: Enabled for development
- **Dialect**: PostgreSQL specific
- **Naming Strategy**: Snake case for database columns
- **Connection Pool**: HikariCP (default)

## 📚 REST API Documentation

The application provides **6 RESTful API modules** for all major functionalities:

### **Available APIs**

1. **Blog Posts API**: `/api/blog-posts`
   - **Operations**: CRUD operations for blog content
   - **Features**: Draft/publish workflow, featured images
   - **Methods**: GET, POST, PUT, DELETE

2. **Comments API**: `/api/comments`
   - **Operations**: Comment management and moderation
   - **Features**: Approval workflow, blog post association
   - **Methods**: GET, POST, PUT, DELETE

3. **Bookings API**: `/api/bookings`
   - **Operations**: Appointment scheduling
   - **Features**: Service selection, status tracking
   - **Methods**: GET, POST, PUT, DELETE

4. **Products API**: `/api/products`
   - **Operations**: Product catalog management
   - **Features**: Inventory tracking, categories, pricing
   - **Methods**: GET, POST, PUT, DELETE

5. **Orders API**: `/api/orders`
   - **Operations**: Order processing and status management
   - **Features**: Status workflow, inventory management
   - **Methods**: GET, POST, PUT

6. **Page Settings API**: `/api/page-settings`
   - **Operations**: Dynamic page configuration
   - **Features**: Enable/disable pages, SEO metadata
   - **Methods**: GET, PUT

### **API Features**
- **JSON Format**: All requests and responses in JSON
- **CORS Enabled**: Cross-origin requests supported
- **UUID IDs**: All resources use UUID identifiers
- **Status Codes**: Standard HTTP status codes (200, 201, 404, 400, 500)
- **Validation**: Input validation using Spring Boot Validation

### **Sample API Calls**

```bash
# Create a product
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ashwagandha Capsules",
    "description": "Premium quality Ashwagandha extract",
    "category": "Supplements",
    "price": 29.99,
    "stock": 100
  }'

# Create a booking
curl -X POST http://localhost:8080/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "service": "Consultation",
    "date": "2024-01-15",
    "time": "10:00 AM"
  }'

# Get all products
curl -X GET http://localhost:8080/api/products

# Update order status (triggers inventory management)
curl -X PUT http://localhost:8080/api/orders/{id} \
  -H "Content-Type: application/json" \
  -d '{"status": "PROCESSING"}'

# Get approved comments for a blog post
curl -X GET http://localhost:8080/api/comments/blog/{blogPostId}

# Update page settings
curl -X PUT http://localhost:8080/api/page-settings/home \
  -H "Content-Type: application/json" \
  -d '{"enabled": true, "title": "Welcome"}'
```

### **Business Logic Features**
- **Order Status Workflow**: PENDING → PROCESSING → SHIPPED → DELIVERED
- **Inventory Management**: Stock automatically reduced/restored based on order status
- **Comment Moderation**: Comments require approval before being visible
- **Blog Post Workflow**: Draft → Pending → Published status flow
- **Page Management**: Dynamic enable/disable of website pages

For complete API documentation, see `docs/API_DOCUMENTATION.md`

## 🔍 Monitoring & Logs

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

-- Check database size
SELECT pg_size_pretty(pg_database_size('ayurveda_db'));
```

- Application logs: Console output
- Database queries: Enabled via `spring.jpa.show-sql=true`
- Health check: http://localhost:8080/actuator/health (if actuator is added)

## 🛠️ Development Setup

### **System Requirements**
- **Java**: JDK 8 or higher
- **Maven**: 3.6 or higher
- **PostgreSQL**: 12 or higher
- **Memory**: Minimum 2GB RAM
- **Disk Space**: 500MB for dependencies

### **IDE Configuration**

#### **IntelliJ IDEA (Recommended)**
1. Import project as Maven project
2. Set Project SDK to Java 8+
3. Enable annotation processing
4. Configure database connection in Database tool window
5. Install Spring Boot plugin (usually pre-installed)

#### **Eclipse**
1. Import as Existing Maven Project
2. Configure Java Build Path
3. Install Spring Tools Suite (STS) plugin
4. Configure database connection
5. Set Java compiler compliance to 1.8

#### **VS Code**
1. Install Java Extension Pack
2. Install Spring Boot Extension Pack
3. Configure Java runtime
4. Use integrated terminal for Maven commands
5. Install PostgreSQL extension for database management

### **Maven Configuration**
- **Java Version**: 8 (source and target)
- **Spring Boot Version**: 2.7.18
- **Packaging**: JAR
- **Build Plugin**: Spring Boot Maven Plugin

### **Database Management**

#### **Using pgAdmin (GUI)**
1. Connect to PostgreSQL server (localhost:5432)
2. Navigate to ayurveda_db database
3. Use Query Tool for SQL operations
4. Monitor query performance and connections
5. View table data and relationships

#### **Using Command Line**
```bash
# Connect to database
psql -U postgres -d ayurveda_db

# List all tables
\dt

# Describe table structure
\d table_name

# View table data
SELECT * FROM products LIMIT 10;

# Check database size
SELECT pg_size_pretty(pg_database_size('ayurveda_db'));

# View active connections
SELECT * FROM pg_stat_activity WHERE datname = 'ayurveda_db';
```

#### **Database Schema Management**
- **Schema File**: `src/main/resources/schema.sql`
- **Auto DDL**: Hibernate automatically creates/updates tables
- **Initial Data**: DataInitializationService creates sample data
- **Indexes**: Performance indexes on frequently queried fields

## 🚀 Deployment & Production

### **Build Process**
```bash
# Clean build
mvn clean compile

# Run tests
mvn test

# Package application
mvn clean package

# Generated JAR
target/ay-connectivity-backend-1.0.0.jar
```

### **Production Checklist**
- [ ] Update database credentials
- [ ] Set `spring.jpa.hibernate.ddl-auto=validate`
- [ ] Disable SQL logging: `spring.jpa.show-sql=false`
- [ ] Configure proper CORS origins
- [ ] Set up SSL/HTTPS configuration
- [ ] Configure connection pooling (HikariCP)
- [ ] Set up database indexes
- [ ] Enable compression
- [ ] Configure firewall rules
- [ ] Set up database backups
- [ ] Implement authentication and authorization
- [ ] Set up rate limiting
- [ ] Enable audit logging
- [ ] Configure logging levels
- [ ] Set up monitoring and health checks

### **Environment Configuration**
```properties
# Production application.properties
spring.profiles.active=prod
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
logging.level.com.ayurveda=INFO
server.port=8080
```

### **Docker Deployment (Optional)**
```dockerfile
# Dockerfile
FROM openjdk:8-jre-slim
VOLUME /tmp
COPY target/ay-connectivity-backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-Djava.security.egd=file:/dev/./urandom", "-jar", "/app.jar"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "8080:8080"
    depends_on:
      - db
    environment:
      - SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/ayurveda_db
  
  db:
    image: postgres:13
    environment:
      - POSTGRES_DB=ayurveda_db
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    ports:
      - "5432:5432"
```

### **Production Deployment Options**

**Option 1: Traditional Server**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Nginx     │    │ Spring Boot │    │ PostgreSQL  │
│ (Reverse    │◄──►│ Application │◄──►│  Database   │
│  Proxy)     │    │   (JAR)     │    │   Server    │
└─────────────┘    └─────────────┘    └─────────────┘
```

**Option 2: Cloud Native (AWS)**
- **ECS/EKS**: Container orchestration
- **RDS PostgreSQL**: Managed database
- **CloudFront**: CDN for static assets
- **Application Load Balancer**: Traffic distribution
- **S3**: Static file storage

**Option 3: Containerized**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Docker    │    │   Docker    │    │   Docker    │
│  (Nginx)    │◄──►│(Spring Boot)│◄──►│(PostgreSQL) │
│             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘
```

### **Performance Specifications**
- **Memory Usage**: ~200-400MB (depending on load)
- **Startup Time**: 10-30 seconds
- **Database Connections**: HikariCP pool (default 10)
- **Concurrent Users**: 100+ (with proper tuning)
- **Response Time**: <200ms for API calls

## 📚 Documentation & Resources

Comprehensive documentation is available in the `docs/` directory:

- **[API Documentation](docs/API_DOCUMENTATION.md)** - Complete REST API reference with examples
- **[Design Document](docs/DESIGN_DOCUMENT.md)** - Technical architecture and design decisions
- **[Flow Diagrams](docs/FLOW_DIAGRAMS.md)** - Visual process flows and workflows
- **[Local Setup Guide](docs/LOCAL_SETUP_GUIDE.md)** - Detailed setup instructions and troubleshooting

### **Additional Resources**
- **Spring Boot Docs**: https://spring.io/projects/spring-boot
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Maven Docs**: https://maven.apache.org/guides/
- **JPA/Hibernate**: https://hibernate.org/orm/documentation/

### **Code Quality & Standards**
- **Java Version**: 8 (compatible with 11, 17)
- **Code Style**: Standard Java conventions
- **Package Structure**: Domain-driven organization
- **Naming**: CamelCase for Java, snake_case for database
- **Documentation**: JavaDoc for public methods
- **Error Handling**: Standard HTTP status codes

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

## 🔮 Future Enhancements & Roadmap

### **Short-term Improvements (v2.0)**
- **Authentication**: JWT-based user authentication
- **Authorization**: Role-based access control (Admin/User)
- **Email Notifications**: Booking confirmations, order updates
- **Payment Gateway**: Stripe/PayPal integration
- **File Upload**: Attachment support for bookings
- **Advanced Search**: Full-text search for products/blog
- **Caching**: Redis for improved performance
- **Testing**: Unit and integration tests

### **Medium-term Goals (v3.0)**
- **Microservices**: Split into separate services
- **API Gateway**: Centralized API management
- **Event Sourcing**: Audit trail and event history
- **Real-time Updates**: WebSocket notifications
- **Advanced Analytics**: Business intelligence dashboard
- **Multi-tenancy**: Support multiple wellness centers
- **Mobile API**: Optimized endpoints for mobile apps

### **Long-term Vision (v4.0+)**
- **Mobile Applications**: React Native/Flutter apps
- **Telemedicine**: Video consultation integration
- **AI Integration**: Health recommendations, chatbot
- **Multi-language**: i18n support
- **IoT Integration**: Health device connectivity
- **Blockchain**: Secure health records
- **Machine Learning**: Predictive analytics
- **Integration Hub**: External health system APIs

### **Technical Debt & Improvements**
- **Security Hardening**: OWASP compliance
- **Performance Optimization**: Query optimization, caching
- **Monitoring**: APM tools, logging aggregation
- **CI/CD Pipeline**: Automated testing and deployment
- **Documentation**: OpenAPI/Swagger integration
- **Code Coverage**: Minimum 80% test coverage

## 🤝 Contributing

### **Development Workflow**
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Follow coding standards (Java 8, Spring Boot conventions)
4. Write tests for new features
5. Update documentation if needed
6. Commit changes (`git commit -m 'Add amazing feature'`)
7. Push to branch (`git push origin feature/amazing-feature`)
8. Open Pull Request with detailed description

### **Code Standards**
- **Java**: Follow Oracle Java conventions
- **Spring Boot**: Use standard annotations and patterns
- **Database**: Use proper JPA annotations
- **API**: RESTful design principles
- **Testing**: Unit tests for business logic
- **Documentation**: Update README and API docs

### **Pull Request Guidelines**
- Clear description of changes
- Reference related issues
- Include test coverage
- Update version numbers if needed
- Ensure all checks pass

## 📝 License & Legal

**License**: MIT License

**Third-party Dependencies**:
- Spring Boot 2.7.18 (Apache License 2.0)
- PostgreSQL Driver (BSD License)
- Hibernate (LGPL 2.1)
- Maven (Apache License 2.0)

**Copyright**: © 2024 Ayurveda Wellness Center

---

## 📊 Project Statistics

- **Lines of Code**: ~2,000+ (Java)
- **API Endpoints**: 20+ REST endpoints
- **Database Tables**: 6 main entities
- **Dependencies**: 4 main Spring Boot starters
- **Build Time**: ~30-60 seconds
- **JAR Size**: ~50-70MB (with dependencies)
- **Startup Time**: 10-30 seconds
- **Memory Usage**: 200-400MB runtime