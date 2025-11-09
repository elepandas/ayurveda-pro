# Ayurveda Wellness Center - Design Document

## 1. System Overview

The Ayurveda Wellness Center application is a comprehensive web-based platform designed to manage an Ayurvedic wellness center's operations, including content management, appointment bookings, product sales, and customer interactions.

### 1.1 Purpose
- Provide online presence for Ayurveda wellness center
- Enable appointment booking system
- Manage product catalog and orders
- Content management for blog and educational materials
- Administrative dashboard for business operations

### 1.2 Scope
- **Frontend**: Static web application with HTML/CSS/JavaScript
- **Backend**: RESTful API built with Spring Boot
- **Database**: PostgreSQL for data persistence
- **Deployment**: Single-server deployment with embedded frontend

## 2. Architecture Design

### 2.1 High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Browser   │    │  Spring Boot    │    │   PostgreSQL    │
│   (Frontend)    │◄──►│   Application   │◄──►│    Database     │
│                 │    │   (Backend)     │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 2.2 Technology Stack

**Backend:**
- **Framework**: Spring Boot 2.7.18
- **Language**: Java 8
- **Database**: PostgreSQL 12+
- **ORM**: Hibernate/JPA
- **Build Tool**: Maven
- **Server**: Embedded Tomcat

**Frontend:**
- **Languages**: HTML5, CSS3, JavaScript (ES6)
- **Styling**: Custom CSS with responsive design
- **Assets**: Static files served by Spring Boot

### 2.3 Architectural Patterns

**MVC (Model-View-Controller)**
- **Model**: JPA Entities (BlogPost, Product, Order, etc.)
- **View**: Static HTML pages with JavaScript
- **Controller**: REST Controllers handling HTTP requests

**Repository Pattern**
- Data access abstraction through Spring Data JPA repositories
- Separation of business logic from data access logic

**RESTful API Design**
- Resource-based URLs
- HTTP methods for CRUD operations
- JSON data exchange format

## 3. System Components

### 3.1 Core Entities

#### BlogPost
- **Purpose**: Content management for blog articles
- **Key Features**: Draft/Published status, featured images, timestamps
- **Relationships**: One-to-many with Comments

#### Product
- **Purpose**: Product catalog management
- **Key Features**: Inventory tracking, categories, pricing
- **Relationships**: Referenced in Order items

#### Booking
- **Purpose**: Appointment scheduling system
- **Key Features**: Service selection, patient information, status tracking
- **Relationships**: Standalone entity

#### Order
- **Purpose**: E-commerce order management
- **Key Features**: Customer details, order items (JSON), status workflow
- **Relationships**: References Products through JSON structure

#### Comment
- **Purpose**: Blog engagement and moderation
- **Key Features**: Approval workflow, spam protection
- **Relationships**: Many-to-one with BlogPost

#### PageSettings
- **Purpose**: Dynamic page configuration
- **Key Features**: Enable/disable pages, SEO metadata
- **Relationships**: Standalone configuration entity

### 3.2 Service Layer

#### DataInitializationService
- **Purpose**: Bootstrap application with initial data
- **Features**: Sample products, blog posts, page settings
- **Execution**: Runs on application startup

### 3.3 Configuration Layer

#### CorsConfig
- **Purpose**: Cross-Origin Resource Sharing configuration
- **Features**: Allows frontend-backend communication
- **Security**: Currently allows all origins (development setup)

#### WebConfig
- **Purpose**: Web-specific configurations
- **Features**: Static resource handling, URL mappings

## 4. Database Design

### 4.1 Entity Relationship Diagram

```
┌─────────────┐     ┌─────────────┐
│ BlogPost    │────►│ Comment     │
│ - id (PK)   │ 1:N │ - id (PK)   │
│ - title     │     │ - blogPostId│
│ - content   │     │ - authorName│
│ - author    │     │ - content   │
│ - status    │     │ - status    │
└─────────────┘     └─────────────┘

┌─────────────┐     ┌─────────────┐
│ Product     │     │ Order       │
│ - id (PK)   │     │ - id (PK)   │
│ - name      │     │ - customer* │
│ - price     │     │ - orderItems│
│ - stock     │     │ - status    │
│ - category  │     │ - total     │
└─────────────┘     └─────────────┘

┌─────────────┐     ┌─────────────┐
│ Booking     │     │PageSettings │
│ - id (PK)   │     │ - pageName  │
│ - name      │     │ - enabled   │
│ - service   │     │ - title     │
│ - date/time │     │ - description│
│ - status    │     └─────────────┘
└─────────────┘
```

### 4.2 Data Integrity

**Primary Keys**: UUID strings for all entities
**Constraints**: NOT NULL on required fields
**Indexes**: Performance optimization on frequently queried fields
**Timestamps**: Automatic creation and update tracking

## 5. API Design

### 5.1 RESTful Principles

**Resource-Based URLs**
- `/api/products` - Product collection
- `/api/products/{id}` - Individual product
- `/api/blog-posts` - Blog post collection

**HTTP Methods**
- `GET` - Retrieve resources
- `POST` - Create new resources
- `PUT` - Update existing resources
- `DELETE` - Remove resources

**Status Codes**
- `200 OK` - Successful retrieval/update
- `201 Created` - Successful creation
- `404 Not Found` - Resource not found
- `400 Bad Request` - Invalid input

### 5.2 Data Format

**Request/Response**: JSON format
**Date Format**: ISO 8601 (yyyy-MM-ddTHH:mm:ss)
**Decimal Precision**: 2 decimal places for monetary values
**UUID Format**: Standard UUID v4 format

## 6. Security Considerations

### 6.1 Current Security Model

**Authentication**: None (public API)
**Authorization**: None (all endpoints accessible)
**CORS**: Permissive (allows all origins)
**Input Validation**: Basic JPA validation

### 6.2 Security Recommendations

**For Production:**
- Implement JWT-based authentication
- Role-based access control (Admin/User)
- Input sanitization and validation
- Rate limiting on API endpoints
- HTTPS enforcement
- Database connection encryption

## 7. Performance Considerations

### 7.1 Database Optimization

**Indexing Strategy**
- Primary key indexes (automatic)
- Foreign key indexes on relationships
- Query-specific indexes on frequently searched fields

**Connection Pooling**
- HikariCP (Spring Boot default)
- Optimized for PostgreSQL

### 7.2 Caching Strategy

**Current**: No caching implemented
**Recommendations**:
- Spring Cache for frequently accessed data
- Redis for session management (if authentication added)
- CDN for static assets in production

## 8. Scalability Design

### 8.1 Current Architecture Limitations

- Single-server deployment
- Embedded database connections
- No horizontal scaling support
- Static file serving from application server

### 8.2 Scalability Recommendations

**Horizontal Scaling**
- Load balancer with multiple application instances
- Separate static file serving (CDN/Nginx)
- Database connection pooling optimization

**Microservices Evolution**
- Separate services for Blog, E-commerce, Booking
- API Gateway for request routing
- Event-driven architecture for service communication

## 9. Monitoring and Logging

### 9.1 Current Logging

**Framework**: Spring Boot default logging (Logback)
**Levels**: INFO level for application events
**Output**: Console output
**SQL Logging**: Enabled for development

### 9.2 Production Monitoring

**Recommendations**:
- Structured logging (JSON format)
- Centralized log aggregation (ELK stack)
- Application metrics (Micrometer + Prometheus)
- Health check endpoints
- Database performance monitoring

## 10. Deployment Architecture

### 10.1 Current Deployment

**Type**: Single JAR deployment
**Server**: Embedded Tomcat
**Database**: External PostgreSQL instance
**Static Files**: Served from classpath resources

### 10.2 Production Deployment Options

**Option 1: Traditional Server**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Nginx     │    │ Spring Boot │    │ PostgreSQL  │
│ (Reverse    │◄──►│ Application │◄──►│  Database   │
│  Proxy)     │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘
```

**Option 2: Containerized**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Docker    │    │   Docker    │    │   Docker    │
│  (Nginx)    │◄──►│(Spring Boot)│◄──►│(PostgreSQL) │
│             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘
```

**Option 3: Cloud Native**
- AWS ECS/EKS for container orchestration
- RDS for managed PostgreSQL
- CloudFront for CDN
- Application Load Balancer

## 11. Development Guidelines

### 11.1 Code Organization

**Package Structure**
```
com.ayurveda/
├── config/          # Configuration classes
├── controller/      # REST endpoints
├── entity/          # JPA entities
├── repository/      # Data access layer
├── service/         # Business logic
└── AyurvedaApplication.java
```

### 11.2 Coding Standards

**Naming Conventions**
- Classes: PascalCase
- Methods/Variables: camelCase
- Constants: UPPER_SNAKE_CASE
- Database Tables: snake_case

**Documentation**
- JavaDoc for public methods
- README for setup instructions
- API documentation for endpoints

## 12. Testing Strategy

### 12.1 Current Testing

**Status**: No automated tests implemented

### 12.2 Recommended Testing Approach

**Unit Tests**
- Service layer business logic
- Repository layer data access
- Utility methods and calculations

**Integration Tests**
- Controller endpoint testing
- Database integration testing
- Full application context testing

**Testing Tools**
- JUnit 5 for unit testing
- Spring Boot Test for integration
- TestContainers for database testing
- MockMvc for API testing

## 13. Future Enhancements

### 13.1 Short-term Improvements

- User authentication and authorization
- Email notifications for bookings/orders
- Payment gateway integration
- Advanced search and filtering
- File upload for attachments

### 13.2 Long-term Vision

- Mobile application (React Native/Flutter)
- Telemedicine integration
- AI-powered health recommendations
- Multi-language support
- Advanced analytics and reporting
- Integration with external health systems