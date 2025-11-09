# Ayurveda Application - Flow Diagrams

## 1. Application Startup Flow

```mermaid
graph TD
    A[Application Start] --> B[Spring Boot Initialization]
    B --> C[Database Connection Setup]
    C --> D[JPA Entity Scanning]
    D --> E[Repository Bean Creation]
    E --> F[Controller Registration]
    F --> G[DataInitializationService]
    G --> H[Sample Data Creation]
    H --> I[Static Resource Mapping]
    I --> J[Server Ready on Port 8080]
    J --> K[Application Running]
```

## 2. User Booking Flow

```mermaid
graph TD
    A[User visits website] --> B[Navigate to Services page]
    B --> C[Select desired service]
    C --> D[Fill booking form]
    D --> E{Form validation}
    E -->|Invalid| F[Show error messages]
    F --> D
    E -->|Valid| G[Submit booking request]
    G --> H[POST /api/bookings]
    H --> I[Generate UUID]
    I --> J[Save to database]
    J --> K[Return booking confirmation]
    K --> L[Show success message]
    L --> M[Admin receives notification]
```

## 3. Product Order Flow

```mermaid
graph TD
    A[User browses products] --> B[Add items to cart]
    B --> C[View cart]
    C --> D[Proceed to checkout]
    D --> E[Fill customer details]
    E --> F[Review order]
    F --> G[Submit order]
    G --> H[POST /api/orders]
    H --> I[Generate order ID]
    I --> J[Save order with PENDING status]
    J --> K[Return order confirmation]
    K --> L[Admin processes order]
    L --> M{Admin action}
    M -->|Approve| N[Update status to PROCESSING]
    M -->|Cancel| O[Update status to CANCELLED]
    N --> P[Reduce product stock]
    P --> Q[Update to SHIPPED]
    Q --> R[Update to DELIVERED]
    O --> S[Restore product stock]
```

## 4. Blog Management Flow

```mermaid
graph TD
    A[Admin creates blog post] --> B[POST /api/blog-posts]
    B --> C[Set status to 'draft']
    C --> D[Save to database]
    D --> E[Admin reviews post]
    E --> F{Ready to publish?}
    F -->|No| G[Edit post content]
    G --> H[PUT /api/blog-posts/{id}]
    H --> E
    F -->|Yes| I[Update status to 'published']
    I --> J[Post visible on website]
    J --> K[Users can view and comment]
    K --> L[POST /api/comments]
    L --> M[Comment status: 'pending']
    M --> N[Admin moderates comments]
    N --> O{Approve comment?}
    O -->|Yes| P[Update status to 'approved']
    O -->|No| Q[Update status to 'rejected']
    P --> R[Comment visible on blog]
```

## 5. Database Transaction Flow

```mermaid
graph TD
    A[HTTP Request] --> B[Controller Method]
    B --> C[Repository Method Call]
    C --> D[JPA/Hibernate Processing]
    D --> E[SQL Query Generation]
    E --> F[Database Execution]
    F --> G{Transaction Success?}
    G -->|Yes| H[Commit Transaction]
    G -->|No| I[Rollback Transaction]
    H --> J[Return Success Response]
    I --> K[Return Error Response]
    J --> L[HTTP 200/201 Response]
    K --> M[HTTP 400/500 Response]
```

## 6. Order Status Workflow

```mermaid
stateDiagram-v2
    [*] --> PENDING: Order Created
    PENDING --> PROCESSING: Admin Approval
    PENDING --> CANCELLED: Admin/Customer Cancel
    PROCESSING --> SHIPPED: Order Dispatched
    PROCESSING --> CANCELLED: Admin Cancel
    SHIPPED --> DELIVERED: Customer Receives
    CANCELLED --> [*]: Order Closed
    DELIVERED --> [*]: Order Complete
    
    note right of PROCESSING: Stock Reduced
    note right of CANCELLED: Stock Restored
```

## 7. Comment Moderation Flow

```mermaid
stateDiagram-v2
    [*] --> pending: Comment Submitted
    pending --> approved: Admin Approves
    pending --> rejected: Admin Rejects
    approved --> [*]: Visible to Public
    rejected --> [*]: Hidden from Public
    
    note right of pending: Default Status
    note right of approved: Shows on Blog
    note right of rejected: Admin Only
```

## 8. API Request/Response Flow

```mermaid
sequenceDiagram
    participant Client
    participant Controller
    participant Service
    participant Repository
    participant Database
    
    Client->>Controller: HTTP Request
    Controller->>Controller: Validate Input
    Controller->>Service: Business Logic Call
    Service->>Repository: Data Access Call
    Repository->>Database: SQL Query
    Database-->>Repository: Query Result
    Repository-->>Service: Entity/Data
    Service-->>Controller: Processed Result
    Controller-->>Client: HTTP Response (JSON)
```

## 9. Product Stock Management Flow

```mermaid
graph TD
    A[Order Status Change] --> B{Status Change Type}
    B -->|PENDING → PROCESSING| C[Reduce Stock]
    B -->|PROCESSING → CANCELLED| D[Restore Stock]
    B -->|Other Changes| E[No Stock Change]
    
    C --> F[Parse Order Items JSON]
    F --> G[For each product]
    G --> H[Find Product by ID]
    H --> I[Current Stock - Quantity]
    I --> J[Update Product Stock]
    J --> K[Save to Database]
    
    D --> L[Parse Order Items JSON]
    L --> M[For each product]
    M --> N[Find Product by ID]
    N --> O[Current Stock + Quantity]
    O --> P[Update Product Stock]
    P --> Q[Save to Database]
```

## 10. Error Handling Flow

```mermaid
graph TD
    A[API Request] --> B[Controller Method]
    B --> C{Input Validation}
    C -->|Invalid| D[Return 400 Bad Request]
    C -->|Valid| E[Service Layer Call]
    E --> F{Business Logic}
    F -->|Error| G[Log Error]
    G --> H[Return 500 Internal Error]
    F -->|Success| I[Repository Call]
    I --> J{Database Operation}
    J -->|Not Found| K[Return 404 Not Found]
    J -->|Success| L[Return 200/201 Success]
    J -->|DB Error| M[Log Database Error]
    M --> N[Return 500 Internal Error]
```

## 11. Frontend-Backend Integration Flow

```mermaid
graph TD
    A[User Action on Frontend] --> B[JavaScript Event Handler]
    B --> C[Prepare Request Data]
    C --> D[Fetch API Call]
    D --> E[HTTP Request to Backend]
    E --> F[Spring Boot Controller]
    F --> G[Process Request]
    G --> H[Database Operation]
    H --> I[Return JSON Response]
    I --> J[Frontend Receives Response]
    J --> K{Response Status}
    K -->|Success| L[Update UI with Data]
    K -->|Error| M[Show Error Message]
    L --> N[User Sees Updated Content]
    M --> N
```

## 12. Page Settings Configuration Flow

```mermaid
graph TD
    A[Admin Access Settings] --> B[GET /api/page-settings]
    B --> C[Display Current Settings]
    C --> D[Admin Modifies Settings]
    D --> E[PUT /api/page-settings/{pageName}]
    E --> F[Update Database]
    F --> G[Return Updated Settings]
    G --> H[Frontend Reflects Changes]
    H --> I{Page Enabled?}
    I -->|Yes| J[Page Accessible to Users]
    I -->|No| K[Page Hidden from Navigation]
```

## 13. Data Initialization Flow

```mermaid
graph TD
    A[Application Startup] --> B[DataInitializationService]
    B --> C{Database Empty?}
    C -->|Yes| D[Create Sample Products]
    D --> E[Create Sample Blog Posts]
    E --> F[Create Page Settings]
    F --> G[Save All to Database]
    G --> H[Initialization Complete]
    C -->|No| I[Skip Initialization]
    I --> H
    H --> J[Application Ready]
```

## 14. CORS Configuration Flow

```mermaid
graph TD
    A[Frontend Request] --> B[Browser CORS Check]
    B --> C{Same Origin?}
    C -->|Yes| D[Allow Request]
    C -->|No| E[Check CORS Headers]
    E --> F[Spring Boot CORS Config]
    F --> G{Origin Allowed?}
    G -->|Yes| H[Add CORS Headers]
    G -->|No| I[Block Request]
    H --> J[Process Request]
    I --> K[CORS Error]
    D --> J
    J --> L[Return Response]
```

## 15. Complete User Journey Flow

```mermaid
graph TD
    A[User visits website] --> B[Browse homepage]
    B --> C{User Interest}
    C -->|Services| D[View services page]
    C -->|Products| E[View products page]
    C -->|Blog| F[View blog page]
    
    D --> G[Book appointment]
    G --> H[Fill booking form]
    H --> I[Submit booking]
    I --> J[Booking confirmation]
    
    E --> K[Add products to cart]
    K --> L[Checkout process]
    L --> M[Place order]
    M --> N[Order confirmation]
    
    F --> O[Read blog posts]
    O --> P[Leave comments]
    P --> Q[Comment moderation]
    Q --> R[Comment published]
    
    J --> S[Admin processes booking]
    N --> T[Admin processes order]
    R --> U[User sees published comment]
    
    S --> V[Booking status updates]
    T --> W[Order status updates]
    U --> X[User engagement]
    
    V --> Y[Service completion]
    W --> Z[Product delivery]
    X --> AA[Return visitor]
```

## Flow Diagram Legend

### Symbols Used
- **Rectangle**: Process/Action
- **Diamond**: Decision Point
- **Circle**: Start/End Point
- **Arrow**: Flow Direction
- **Dashed Line**: Optional Flow

### Status Codes
- **200**: Success
- **201**: Created
- **400**: Bad Request
- **404**: Not Found
- **500**: Internal Server Error

### Database Operations
- **CREATE**: Insert new record
- **READ**: Select/Query data
- **UPDATE**: Modify existing record
- **DELETE**: Remove record