# Ayurveda API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
Currently, the API does not require authentication. All endpoints are publicly accessible.

## Common Response Codes
- `200 OK` - Success
- `201 Created` - Resource created successfully
- `404 Not Found` - Resource not found
- `400 Bad Request` - Invalid request data
- `500 Internal Server Error` - Server error

---

## 📝 Blog Posts API

### Get All Blog Posts
```http
GET /api/blog-posts
```

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Blog Post Title",
    "content": "Full blog content...",
    "excerpt": "Short excerpt...",
    "author": "Author Name",
    "status": "published",
    "featuredImage": "image-url",
    "createdAt": "2024-01-01T10:00:00",
    "updatedAt": "2024-01-01T10:00:00"
  }
]
```

### Get Blog Post by ID
```http
GET /api/blog-posts/{id}
```

### Create Blog Post
```http
POST /api/blog-posts
Content-Type: application/json

{
  "title": "New Blog Post",
  "content": "Blog content here...",
  "excerpt": "Short description",
  "author": "Author Name",
  "status": "draft",
  "featuredImage": "image-url"
}
```

### Update Blog Post
```http
PUT /api/blog-posts/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "status": "published"
}
```

### Delete Blog Post
```http
DELETE /api/blog-posts/{id}
```

---

## 💬 Comments API

### Get Approved Comments for Blog Post
```http
GET /api/comments/blog/{blogPostId}
```

### Get All Comments for Blog Post (Admin)
```http
GET /api/comments/admin/blog/{blogPostId}
```

### Get Pending Comments (Admin)
```http
GET /api/comments/admin/pending
```

### Get All Comments (Admin)
```http
GET /api/comments/admin/all
```

### Create Comment
```http
POST /api/comments
Content-Type: application/json

{
  "blogPostId": "blog-post-uuid",
  "authorName": "Commenter Name",
  "authorEmail": "email@example.com",
  "content": "Comment content here..."
}
```

### Update Comment (Admin)
```http
PUT /api/comments/{id}
Content-Type: application/json

{
  "status": "approved"
}
```

### Delete Comment
```http
DELETE /api/comments/{id}
```

---

## 📅 Bookings API

### Get All Bookings
```http
GET /api/bookings
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Patient Name",
    "email": "patient@example.com",
    "phone": "+1234567890",
    "service": "Consultation",
    "date": "2024-01-15",
    "time": "10:00 AM",
    "age": "30",
    "allergies": "None",
    "status": "pending",
    "hasAttachment": false,
    "attachmentUrl": null,
    "createdAt": "2024-01-01T10:00:00",
    "updatedAt": "2024-01-01T10:00:00"
  }
]
```

### Get Booking by ID
```http
GET /api/bookings/{id}
```

### Create Booking
```http
POST /api/bookings
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "service": "Panchakarma Treatment",
  "date": "2024-01-15",
  "time": "2:00 PM",
  "age": "35",
  "allergies": "Peanuts"
}
```

### Update Booking
```http
PUT /api/bookings/{id}
Content-Type: application/json

{
  "status": "confirmed"
}
```

### Delete Booking
```http
DELETE /api/bookings/{id}
```

---

## 🛍️ Products API

### Get All Products
```http
GET /api/products
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Ashwagandha Capsules",
    "description": "Premium quality Ashwagandha extract",
    "category": "Supplements",
    "price": 29.99,
    "stock": 100,
    "imageUrl": "product-image-url",
    "createdAt": "2024-01-01T10:00:00",
    "updatedAt": "2024-01-01T10:00:00"
  }
]
```

### Get Product by ID
```http
GET /api/products/{id}
```

### Create Product
```http
POST /api/products
Content-Type: application/json

{
  "name": "Triphala Powder",
  "description": "Organic Triphala powder for digestive health",
  "category": "Herbal Powders",
  "price": 19.99,
  "stock": 50,
  "imageUrl": "image-url"
}
```

### Update Product
```http
PUT /api/products/{id}
Content-Type: application/json

{
  "price": 24.99,
  "stock": 75
}
```

### Delete Product
```http
DELETE /api/products/{id}
```

---

## 🛒 Orders API

### Get All Orders
```http
GET /api/orders
```

**Response:**
```json
[
  {
    "id": "uuid",
    "customerName": "Jane Smith",
    "customerEmail": "jane@example.com",
    "customerPhone": "+1234567890",
    "deliveryAddress": "123 Main St, City, State 12345",
    "totalAmount": 89.97,
    "status": "PENDING",
    "orderItems": "[{\"id\":\"product-id\",\"name\":\"Product Name\",\"price\":29.99,\"quantity\":3}]",
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

### Get Order by ID
```http
GET /api/orders/{id}
```

### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+1234567890",
  "deliveryAddress": "456 Oak Ave, City, State 67890",
  "totalAmount": 59.98,
  "orderItems": "[{\"id\":\"prod-1\",\"name\":\"Ashwagandha\",\"price\":29.99,\"quantity\":2}]"
}
```

### Update Order Status
```http
PUT /api/orders/{id}
Content-Type: application/json

{
  "status": "PROCESSING"
}
```

**Order Status Flow:**
- `PENDING` → `PROCESSING` (reduces product stock)
- `PROCESSING` → `SHIPPED`
- `PROCESSING` → `CANCELLED` (restores product stock)
- `SHIPPED` → `DELIVERED`

---

## ⚙️ Page Settings API

### Get All Page Settings
```http
GET /api/page-settings
```

**Response:**
```json
[
  {
    "pageName": "home",
    "enabled": true,
    "title": "Ayurveda Wellness Center",
    "description": "Welcome to our traditional Ayurveda wellness center"
  }
]
```

### Get Page Settings by Name
```http
GET /api/page-settings/{pageName}
```

### Update Page Settings
```http
PUT /api/page-settings/{pageName}
Content-Type: application/json

{
  "enabled": true,
  "title": "Updated Page Title",
  "description": "Updated page description"
}
```

---

## 📋 Data Models

### BlogPost
```json
{
  "id": "string (UUID)",
  "title": "string (required)",
  "content": "string (TEXT)",
  "excerpt": "string",
  "author": "string (required)",
  "status": "string (draft|pending|published)",
  "featuredImage": "string (URL)",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Comment
```json
{
  "id": "string (UUID)",
  "blogPostId": "string (required)",
  "authorName": "string (required)",
  "authorEmail": "string (required)",
  "content": "string (required)",
  "status": "string (pending|approved|rejected)",
  "createdAt": "datetime"
}
```

### Booking
```json
{
  "id": "string (UUID)",
  "name": "string (required)",
  "email": "string (required)",
  "phone": "string (required)",
  "service": "string (required)",
  "date": "string (required)",
  "time": "string (required)",
  "age": "string",
  "allergies": "string",
  "status": "string (pending|confirmed|cancelled)",
  "hasAttachment": "boolean",
  "attachmentUrl": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Product
```json
{
  "id": "string (UUID)",
  "name": "string (required)",
  "description": "string",
  "category": "string (required)",
  "price": "decimal (required)",
  "stock": "integer",
  "imageUrl": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Order
```json
{
  "id": "string (UUID)",
  "customerName": "string (required)",
  "customerEmail": "string (required)",
  "customerPhone": "string (required)",
  "deliveryAddress": "string (required)",
  "totalAmount": "decimal (required)",
  "status": "string (PENDING|PROCESSING|SHIPPED|DELIVERED|CANCELLED)",
  "orderItems": "string (JSON array)",
  "createdAt": "datetime"
}
```

### PageSettings
```json
{
  "pageName": "string (primary key)",
  "enabled": "boolean",
  "title": "string",
  "description": "string"
}
```

---

## 🔧 Error Handling

### Error Response Format
```json
{
  "timestamp": "2024-01-01T10:00:00.000+00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Resource not found",
  "path": "/api/products/invalid-id"
}
```

### Common Error Scenarios
- **404 Not Found**: Resource with given ID doesn't exist
- **400 Bad Request**: Invalid request body or missing required fields
- **500 Internal Server Error**: Database connection issues or server errors

---

## 📊 Testing

### Sample cURL Commands

**Create a product:**
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Brahmi Tablets",
    "description": "Memory enhancing herbal tablets",
    "category": "Supplements",
    "price": 24.99,
    "stock": 100
  }'
```

**Create a booking:**
```bash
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
```