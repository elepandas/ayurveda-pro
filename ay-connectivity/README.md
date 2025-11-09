# Ayurveda Connectivity - Full Stack Application

A complete Ayurvedic healthcare management system with Java 8 Spring Boot backend and embedded vanilla JavaScript frontend, featuring e-commerce, blog management, appointment booking, and comprehensive admin controls.

## Project Overview

This application provides a comprehensive platform for an Ayurvedic healthcare practice, featuring:

- **Customer Portal**: Appointment booking, e-commerce shopping, blog reading with comments, service information
- **Admin Dashboard**: Complete business management with booking, product, order, blog, and comment management ( Demo credentials: admin / ayurveda123)
- **E-commerce System**: Full shopping cart, order placement, inventory management with INR currency
- **Blog System**: Content management with customer comments and admin approval workflow
- **RESTful API**: Java 8 Spring Boot backend with PostgreSQL database
- **Embedded Frontend**: Vanilla JavaScript served by Spring Boot with responsive design

## Architecture

```
ay-connectivity/
├── backend/                           # Java 8 Spring Boot Application
│   ├── src/main/java/com/ayurveda/
│   │   ├── entity/                   # JPA entities
│   │   ├── repository/               # Data repositories
│   │   ├── controller/               # REST controllers
│   │   └── config/                   # Configuration classes
│   ├── src/main/resources/
│   │   ├── static/                   # Frontend files (HTML/CSS/JS)
│   │   └── application.properties    # Database configuration
│   └── pom.xml                      # Maven dependencies
├── public/                           # Static assets (images, icons)
└── run-app.bat                      # Application startup script
```

## Technology Stack

### Backend
- **Java 8** - Programming language
- **Spring Boot 2.7.18** - Framework (Java 8 compatible)
- **Spring Data JPA** - Database abstraction
- **PostgreSQL** - Database
- **Maven** - Build tool

### Frontend
- **Vanilla JavaScript (ES6+)** - No frameworks
- **HTML5 & CSS3** - Modern web standards
- **Fetch API** - HTTP requests
- **CSS Grid & Flexbox** - Responsive layouts

## Quick Start

### Prerequisites
- Java 8 or higher
- Maven 3.6+
- PostgreSQL 12+
- Web browser with ES6 support

### 1. Database Setup
```sql
CREATE DATABASE ayurveda_db;
```

### 2. Start Application
```bash
# Option 1: Use startup script
run-app.bat

# Option 2: Manual start
cd backend
mvn spring-boot:run
```
Application will be available on `http://localhost:8080`

## API Endpoints

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/{id}` - Update booking
- `DELETE /api/bookings/{id}` - Delete booking

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Orders (E-commerce)
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create order
- `PUT /api/orders/{id}` - Update order status
- `GET /api/orders/{id}` - Get order details

### Blog Posts
- `GET /api/blog-posts` - Get all blog posts
- `POST /api/blog-posts` - Create blog post
- `PUT /api/blog-posts/{id}` - Update blog post
- `DELETE /api/blog-posts/{id}` - Delete blog post

### Comments
- `GET /api/comments/blog/{blogPostId}` - Get approved comments for blog post
- `GET /api/comments/admin/blog/{blogPostId}` - Get all comments for blog post (admin)
- `POST /api/comments` - Create comment (pending approval)
- `PUT /api/comments/{id}` - Update comment status
- `DELETE /api/comments/{id}` - Delete comment

### Page Settings
- `GET /api/page-settings/{page}` - Get page visibility settings
- `PUT /api/page-settings/{page}` - Update page visibility

## Database Schema

The application automatically creates these tables:
- `bookings` - Appointment bookings with customer details and status tracking
- `products` - Ayurvedic products with inventory management and categories
- `orders` - E-commerce orders with customer information and order items
- `blog_posts` - Blog content with approval workflow (draft/pending/published)
- `comments` - Blog comments with approval system (pending/approved/rejected)
- `page_settings` - Page visibility controls for admin
- `users` - User management system

## Features

### Customer Features
- **Appointment Booking**: Schedule consultations with Indian mobile number validation
- **E-commerce Shopping**: 
  - Browse products with category filtering
  - Shopping cart with quantity management
  - Order placement with INR currency (₹)
  - Real-time stock validation
  - Order tracking
- **Blog System**: 
  - Read published blog posts
  - Collapsible comments section
  - Submit comments for admin approval
  - Individual blog post pages with social sharing
- **Responsive Design**: Mobile-friendly interface across all pages
- **Contact Forms**: Multiple ways to get in touch with validation

### Admin Features
- **Comprehensive Dashboard**: 
  - Overview of bookings, products, orders, and blog statistics
  - Real-time metrics and counts
- **Booking Management**: 
  - View, update, and manage appointments
  - Status tracking (pending, confirmed, completed, cancelled)
- **E-commerce Management**:
  - Product CRUD operations with inventory tracking
  - Order management with status updates
  - Automatic inventory adjustments
  - Revenue tracking in INR
- **Content Management**: 
  - Blog post creation and editing
  - Content approval workflow
  - Comment moderation system
  - Page visibility controls
- **Security**: 
  - Secure admin login with session management
  - Protected admin routes
  - Authentication middleware

## Admin Access

- **URL**: `http://localhost:8080/admin/dashboard.html` (redirects to login if not authenticated)
- **Login Modal**: Available on any page via footer "Admin Login" link
- **Username**: `admin`
- **Password**: `ayurveda123`
- **Session**: 24-hour session timeout with automatic logout

### Admin Pages
- **Dashboard**: `/admin/dashboard.html` - Overview and statistics
- **Bookings**: `/admin/bookings.html` - Appointment management
- **Products**: `/admin/products.html` - Product and inventory management
- **Orders**: `/admin/orders.html` - E-commerce order management
- **Blog**: `/admin/blog.html` - Blog post and comment management
- **Users**: `/admin/users.html` - User management (placeholder)
- **Settings**: `/admin/settings.html` - Page visibility and system settings

## Development

### Adding New Features

1. **Backend**: Add new entities, repositories, and controllers in `backend/src/main/java/com/ayurveda/`
2. **Frontend**: Modify files in `backend/src/main/resources/static/`
3. **API Integration**: Update service classes in `static/js/main.js`
4. **Admin Pages**: Follow existing patterns in `/admin/` directory
5. **Authentication**: Use `AdminAuthProtection` for securing new admin pages

### Key Components

#### Backend Structure
- **Entities**: `Booking`, `Product`, `Order`, `BlogPost`, `Comment`, `PageSettings`
- **Repositories**: JPA repositories with custom query methods
- **Controllers**: RESTful controllers with CORS configuration
- **Services**: Business logic layer (integrated in controllers)

#### Frontend Structure
- **Main JS**: `static/js/main.js` - Core services and utilities
- **Admin Auth**: `static/js/admin-auth.js` - Authentication protection
- **Styles**: `static/css/styles.css` - Ayurveda-themed responsive design
- **Pages**: Customer pages in `static/pages/`, Admin pages in `static/admin/`

### Database Changes
The application uses JPA with `hibernate.ddl-auto=update`, so schema changes are automatically applied.

### CORS Configuration
CORS is configured to allow all origins for development. Update `CorsConfig.java` for production.

### Validation
- **Indian Mobile Numbers**: 10 digits starting with 6-9
- **Email Validation**: Standard email format validation
- **Form Validation**: Client-side and server-side validation

## Production Deployment

### Backend
1. Update `application.properties` with production database credentials
2. Build: `mvn clean package`
3. Deploy the generated JAR file
4. Ensure PostgreSQL is accessible

### Frontend
1. Update API_BASE_URL in `static/js/main.js` if needed
2. Frontend is automatically included in the JAR file

## Security Considerations

- **Change default admin credentials** in production
- **Use HTTPS** in production environment
- **Admin Authentication**: Session-based with 24-hour timeout
- **Input Validation**: Client-side and server-side validation for all forms
- **SQL Injection Protection**: JPA/Hibernate parameterized queries
- **XSS Protection**: HTML escaping in admin interfaces
- **CORS Configuration**: Restrict origins in production
- **Environment Variables**: Use for sensitive configuration (database credentials, etc.)
- **Admin Route Protection**: All admin pages require authentication

## Currency and Localization

- **Currency**: Indian Rupees (₹) throughout the application
- **Mobile Validation**: Indian mobile number format (10 digits, 6-9 prefix)
- **Date Format**: Localized date formatting
- **Responsive Design**: Mobile-first approach for Indian market

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes and test thoroughly
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Key Features Summary

### E-commerce System
- Shopping cart with real-time inventory
- Order placement and tracking
- Admin order management with status updates
- Automatic inventory adjustments
- INR currency support

### Blog Management
- Customer blog submission (pending approval)
- Admin content management
- Comment system with moderation
- Individual blog post pages
- Social sharing functionality

### Appointment System
- Customer booking with validation
- Admin appointment management
- Status tracking and updates

### Admin Dashboard
- Comprehensive business overview
- Real-time statistics
- Complete CRUD operations
- Page visibility controls

## Support

For issues and questions:
1. Check browser console for JavaScript errors
2. Verify backend logs for API issues
3. Ensure PostgreSQL database is running
4. Check admin authentication for protected routes
5. Validate API endpoints using browser network tab

## Recent Updates

- ✅ Complete e-commerce system with shopping cart
- ✅ Blog comment system with admin approval
- ✅ Currency conversion to INR (₹)
- ✅ Indian mobile number validation
- ✅ Responsive admin dashboard
- ✅ Inventory management system
- ✅ Page visibility controls
- ✅ Session-based admin authentication
- ✅ Collapsible blog comments section