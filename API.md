# API Integration Guide

## Overview

This document describes how the frontend communicates with the backend API and what the backend needs to implement for full integration.

## Base Configuration

**API Base URL:** Configured in `.env.local`
```env
VITE_API_URL=http://localhost:3001/api
```

**HTTP Client:** Axios with automatic token management
- Request interceptors add `Authorization: Bearer {token}` header
- Response interceptors handle 401 errors and refresh tokens
- All requests include proper error handling

## Authentication Flow

### 1. Register New User

**Frontend Call:**
```typescript
const { mutate: register } = useRegister();
register({ firstName, lastName, email, password, role });
```

**API Endpoint:**
```
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "staff"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "userId123",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "staff",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Response (400/409):**
```json
{
  "success": false,
  "error": {
    "code": "EMAIL_ALREADY_EXISTS",
    "message": "Email already registered"
  }
}
```

### 2. Login User

**Frontend Call:**
```typescript
const { mutate: login } = useLogin();
login({ email, password });
```

**API Endpoint:**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "userId123",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "staff",
      "lastLogin": "2024-01-15T10:30:00Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### 3. Refresh Token

**Automatic on 401 Response:**
```
POST /api/auth/refresh
Authorization: Bearer {expiredAccessToken}
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "accessToken": "newAccessToken...",
    "refreshToken": "newRefreshToken..."
  }
}
```

### 4. Get Current User

**Frontend Call:**
```typescript
const { data: user } = useAuthMe();
```

**API Endpoint:**
```
GET /api/auth/me
Authorization: Bearer {accessToken}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "userId123",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "staff",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00Z",
    "lastLogin": "2024-01-15T10:30:00Z"
  }
}
```

### 5. Change Password

**Frontend Call:**
```typescript
const { mutate: changePassword } = useChangePassword();
changePassword({ currentPassword, newPassword, confirmPassword });
```

**API Endpoint:**
```
POST /api/auth/change-password
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass456!",
  "confirmPassword": "NewPass456!"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

## Products API

### List Products (Paginated)

**Frontend Call:**
```typescript
const { data: { data: products, pagination } } = useProducts({ page: 1, limit: 10, search: "..." });
```

**API Endpoint:**
```
GET /api/products?page=1&limit=10&search=laptop&status=active
Authorization: Bearer {accessToken}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "product123",
      "name": "Laptop",
      "sku": "SKU-001",
      "barcode": "123456789",
      "description": "High-performance laptop",
      "category": "electronics",
      "quantity": 50,
      "reorderLevel": 10,
      "purchasePrice": 500,
      "sellingPrice": 799,
      "supplier": "supplier123",
      "status": "active",
      "image": "https://...",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "pages": 5,
    "total": 50
  }
}
```

### Get Product Details

**API Endpoint:**
```
GET /api/products/:id
Authorization: Bearer {accessToken}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "product123",
    "name": "Laptop",
    "sku": "SKU-001",
    "barcode": "123456789",
    "description": "High-performance laptop",
    "category": "electronics",
    "quantity": 50,
    "reorderLevel": 10,
    "purchasePrice": 500,
    "sellingPrice": 799,
    "supplier": "supplier123",
    "status": "active",
    "image": "https://...",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

### Create Product

**Frontend Call:**
```typescript
const { mutate: createProduct } = useCreateProduct();
createProduct({ name, sku, barcode, description, category, quantity, reorderLevel, purchasePrice, sellingPrice, supplier });
```

**API Endpoint:**
```
POST /api/products
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "Laptop",
  "sku": "SKU-001",
  "barcode": "123456789",
  "description": "High-performance laptop",
  "category": "electronics",
  "quantity": 50,
  "reorderLevel": 10,
  "purchasePrice": 500,
  "sellingPrice": 799,
  "supplier": "supplier123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "product123",
    "name": "Laptop",
    ...
  }
}
```

### Update Product

**Frontend Call:**
```typescript
const { mutate: updateProduct } = useUpdateProduct();
updateProduct({ id: "productId", data: { ...updates } });
```

**API Endpoint:**
```
PATCH /api/products/:id
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "Updated Laptop",
  "quantity": 55,
  ...
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "product123",
    ...
  }
}
```

### Delete Product

**Frontend Call:**
```typescript
const { mutate: deleteProduct } = useDeleteProduct();
deleteProduct("productId");
```

**API Endpoint:**
```
DELETE /api/products/:id
Authorization: Bearer {accessToken}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

## Categories API

Similar structure to Products:
- `GET /api/categories` - List categories
- `GET /api/categories/:id` - Get category
- `POST /api/categories` - Create category
- `PATCH /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

**Create Category Request:**
```json
{
  "name": "Electronics",
  "description": "Electronic devices",
  "status": "active"
}
```

## Suppliers API

Similar structure to Products:
- `GET /api/suppliers` - List suppliers
- `GET /api/suppliers/:id` - Get supplier
- `POST /api/suppliers` - Create supplier
- `PATCH /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

**Create Supplier Request:**
```json
{
  "name": "Acme Corp",
  "email": "contact@acme.com",
  "phone": "+1 (555) 000-0000",
  "address": "123 Business St",
  "gstNumber": "GST12345"
}
```

## Inventory API

### List Transactions

**Frontend Call:**
```typescript
const { data } = useInventoryTransactions({ page: 1, limit: 10 });
```

**API Endpoint:**
```
GET /api/inventory/transactions?page=1&limit=10
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "trans123",
      "product": {
        "_id": "product123",
        "name": "Laptop"
      },
      "transactionType": "STOCK_IN",
      "quantity": 10,
      "remarks": "Purchase order #001",
      "createdAt": "2024-01-15T10:30:00Z",
      "createdBy": "john@example.com"
    }
  ],
  "pagination": { ... }
}
```

### Create Transaction

**Frontend Call:**
```typescript
const { mutate } = useCreateTransaction();
mutate({ product, transactionType, quantity, remarks });
```

**API Endpoint:**
```
POST /api/inventory/transactions
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "product": "product123",
  "transactionType": "STOCK_IN",
  "quantity": 10,
  "remarks": "Purchase order #001"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "trans123",
    ...
  }
}
```

### Get Audit Logs

**Frontend Call:**
```typescript
const { data } = useAuditLogs({ page: 1, limit: 10 });
```

**API Endpoint:**
```
GET /api/inventory/audit-logs?page=1&limit=10
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "log123",
      "action": "CREATE",
      "module": "PRODUCT",
      "entity": "product123",
      "changes": { ... },
      "userId": "user123",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": { ... }
}
```

### Get Low Stock Products

**API Endpoint:**
```
GET /api/inventory/low-stock
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "product123",
      "name": "Laptop",
      "quantity": 5,
      "reorderLevel": 10
    }
  ]
}
```

## Dashboard API

### Get Dashboard Statistics

**Frontend Call:**
```typescript
const { data } = useDashboardStats();
```

**API Endpoint:**
```
GET /api/dashboard/stats
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "totalProducts": 150,
    "totalCategories": 8,
    "lowStockItems": 5,
    "stockValue": 50000,
    "todayTransactions": 12
  }
}
```

### Get Inventory Trend

**API Endpoint:**
```
GET /api/dashboard/inventory-trend?days=30
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    { "date": "2024-01-01", "in": 100, "out": 50 },
    { "date": "2024-01-02", "in": 150, "out": 75 },
    ...
  ]
}
```

### Get Category Distribution

**API Endpoint:**
```
GET /api/dashboard/category-distribution
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    { "name": "Electronics", "value": 45 },
    { "name": "Furniture", "value": 30 },
    { "name": "Software", "value": 25 }
  ]
}
```

### Get Stock Movement

**API Endpoint:**
```
GET /api/dashboard/stock-movement?days=30
Authorization: Bearer {accessToken}
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    { "date": "2024-01-01", "in": 100, "out": 50 },
    { "date": "2024-01-02", "in": 150, "out": 75 },
    ...
  ]
}
```

## Error Handling

### Standard Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Success |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid/expired token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Duplicate resource |
| 500 | Server Error |

### Frontend Error Handling

Errors are handled by axios interceptor and displayed via Alert component:

```typescript
// Errors automatically caught and shown
{error && <Alert type="error">{error}</Alert>}
```

## Pagination

All list endpoints support pagination:

**Query Parameters:**
- `page`: Current page (default: 1)
- `limit`: Items per page (default: 10)
- `search`: Search query (optional)
- `sortBy`: Sort field (optional)
- `order`: Sort order - 'asc' or 'desc' (optional)

**Response Includes:**
```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "pages": 5,
    "total": 50
  }
}
```

## Authentication Headers

All requests to protected endpoints must include:

```
Authorization: Bearer {accessToken}
```

Example:
```
GET /api/products
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## CORS Requirements

Backend must configure CORS to allow requests from frontend:

```javascript
// Backend Express example
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## Rate Limiting (Recommended)

Implement rate limiting on the backend:
- Authentication endpoints: 5 requests per 15 minutes per IP
- API endpoints: 100 requests per minute per token
- Return `429 Too Many Requests` when exceeded

## Logging & Monitoring (Recommended)

Log all API calls including:
- Endpoint accessed
- User who accessed it
- Request/response data (excluding sensitive info)
- Error details
- Response time

Use for audit trail and debugging.

---

**This guide ensures seamless integration between the frontend and backend. Follow these specifications exactly for best results.**
