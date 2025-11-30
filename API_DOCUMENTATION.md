# API Response Format Documentation

## Standard Response Format

All API endpoints follow this standard response format:

### Success Response (2xx)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // response data
  }
}
```

### Error Response (4xx/5xx)
```json
{
  "success": false,
  "message": "Error description"
}
```

## Endpoints Reference

### Contact Management

#### Create Contact
```http
POST /api/v1/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Service Inquiry",
  "message": "I'm interested in your services"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully. We will contact you soon!",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "status": "new",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Get All Contacts
```http
GET /api/v1/contact
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Service Inquiry",
      "status": "new",
      "isRead": false,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Services

#### Get All Services
```http
GET /api/v1/services
GET /api/v1/services?category=marketing
```

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "_id": "...",
      "title": "SEO Optimization",
      "description": "Boost your website visibility...",
      "shortDescription": "Search engine optimization",
      "icon": "🔍",
      "pricing": "From $1,500/month",
      "features": ["On-Page SEO", "Technical SEO"],
      "category": "digital",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### Create Service (Admin)
```http
POST /api/v1/services
Content-Type: application/json

{
  "title": "New Service",
  "description": "Full description",
  "shortDescription": "Brief description",
  "icon": "📊",
  "pricing": "From $1,000/month",
  "features": ["Feature 1", "Feature 2"],
  "category": "marketing"
}
```

### Portfolio

#### Get Portfolio
```http
GET /api/v1/portfolio
GET /api/v1/portfolio?category=web
GET /api/v1/portfolio?featured=true
```

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "_id": "...",
      "title": "E-Commerce Platform",
      "description": "Complete redesign...",
      "image": "https://example.com/image.jpg",
      "link": "https://project.com",
      "category": "web",
      "client": "Client Name",
      "technologies": ["React", "Node.js", "MongoDB"],
      "year": 2024,
      "featured": true,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Testimonials

#### Get Testimonials
```http
GET /api/v1/testimonials
GET /api/v1/testimonials?featured=true
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "...",
      "name": "Sarah Johnson",
      "designation": "CEO",
      "company": "TechStore Inc.",
      "message": "SOLVER transformed our business...",
      "image": "https://example.com/image.jpg",
      "rating": 5,
      "featured": true,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Newsletter

#### Subscribe
```http
POST /api/v1/newsletter/subscribe
Content-Type: application/json

{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed to newsletter",
  "data": {
    "_id": "...",
    "email": "user@example.com",
    "isActive": true,
    "subscribedAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Unsubscribe
```http
POST /api/v1/newsletter/unsubscribe
Content-Type: application/json

{
  "email": "user@example.com"
}
```

## Error Codes

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Bad Request | Missing or invalid required fields |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Email already exists (newsletter) |
| 429 | Too Many Requests | Rate limit exceeded (contact) |
| 500 | Internal Server Error | Server error |

## Rate Limiting

- Contact form: 1 submission per 5 minutes per IP
- No rate limit on GET requests
- Newsletter: Duplicate prevention on email

## CORS Headers

All responses include:
```
Access-Control-Allow-Origin: http://localhost:5173 (or configured CLIENT_URL)
Access-Control-Allow-Credentials: true
```

## Pagination (Future Enhancement)

```http
GET /api/v1/services?page=1&limit=10
```

---

Last Updated: 2024
