# ManageInventory Backend + Frontend Integration Guide

Use this file as the handoff contract between the frontend repo and a separate backend repo.
If this file is copied into the backend folder, it explains what the backend must expose so the current frontend works without frontend rewrites.

## Frontend API Connection

The frontend calls:

```env
VITE_API_URL=/api
```

Local Vite development proxies `/api` to:

```txt
http://localhost:3001
```

So backend local development should run on:

```txt
http://localhost:3001
```

All backend routes should be mounted under:

```txt
/api
```

Example:

```txt
Frontend request: /api/auth/login
Backend route:   http://localhost:3001/api/auth/login
```

## Required Backend Env

```env
NODE_ENV=development
PORT=3001
MONGODB_URI=mongodb://root:password@mongo:27017/inventory?authSource=admin
JWT_SECRET=replace-with-access-token-secret
JWT_REFRESH_SECRET=replace-with-refresh-token-secret
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=30d
CORS_ORIGIN=http://localhost:5173,http://localhost:3000,http://localhost
```

## Response Format

Normal response:

```json
{
  "success": true,
  "message": "Done",
  "data": {},
  "statusCode": 200
}
```

Paginated response:

```json
{
  "success": true,
  "message": "Fetched",
  "data": [],
  "pagination": {
    "total": 0,
    "page": 1,
    "limit": 10,
    "pages": 0
  },
  "statusCode": 200
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "statusCode": 400,
  "errors": [
    { "field": "email", "message": "Invalid email address" }
  ]
}
```

## Auth Contract

The frontend stores tokens in cookies:

```txt
access_token
refresh_token
```

Send protected responses only when this header is valid:

```txt
Authorization: Bearer <accessToken>
```

Login must return:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "user-id",
      "firstName": "Admin",
      "lastName": "User",
      "email": "admin@example.com",
      "role": "admin",
      "status": "active",
      "createdAt": "2026-01-01T00:00:00.000Z",
      "updatedAt": "2026-01-01T00:00:00.000Z"
    },
    "accessToken": "jwt-access-token",
    "refreshToken": "jwt-refresh-token"
  },
  "statusCode": 200
}
```

Refresh token must return:

```json
{
  "success": true,
  "message": "Token refreshed",
  "data": {
    "accessToken": "new-jwt-access-token"
  },
  "statusCode": 200
}
```

If access token is expired, return `401`. The frontend will call `/api/auth/refresh` once and retry the original request.

## Required Endpoints

### Auth

```txt
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
GET  /api/auth/me
POST /api/auth/change-password
POST /api/auth/forgot-password
POST /api/auth/reset-password/:token
POST /api/auth/verify-email/:token
```

### Dashboard

```txt
GET /api/dashboard/stats
GET /api/dashboard/inventory-trend?days=30
GET /api/dashboard/category-distribution
GET /api/dashboard/stock-movement?days=30
GET /api/dashboard/recent-transactions?limit=5
```

Dashboard stats shape:

```json
{
  "totalProducts": 120,
  "totalCategories": 8,
  "lowStockProducts": 5,
  "stockValue": 250000,
  "todaysTransactions": 12
}
```

Chart item shape:

```json
{ "name": "Jan", "value": 40 }
```

### Categories

```txt
GET    /api/categories?page=1&limit=10&search=abc
GET    /api/categories/:id
POST   /api/categories
PATCH  /api/categories/:id
DELETE /api/categories/:id
GET    /api/categories/search?q=abc&page=1&limit=10
```

Category shape:

```json
{
  "_id": "category-id",
  "name": "Electronics",
  "description": "Devices and accessories",
  "status": "active",
  "createdBy": "user-id",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

### Suppliers

```txt
GET    /api/suppliers?page=1&limit=10&search=abc
GET    /api/suppliers/:id
POST   /api/suppliers
PATCH  /api/suppliers/:id
DELETE /api/suppliers/:id
GET    /api/suppliers/search?q=abc&page=1&limit=10
```

Supplier shape:

```json
{
  "_id": "supplier-id",
  "name": "ABC Traders",
  "email": "sales@example.com",
  "phone": "+91 9999999999",
  "address": "Business address",
  "gstNumber": "optional-gst",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

### Products

```txt
GET    /api/products?page=1&limit=10&search=abc
GET    /api/products/:id
POST   /api/products
PATCH  /api/products/:id
DELETE /api/products/:id
GET    /api/products/search?q=abc&page=1&limit=10
POST   /api/products/import
GET    /api/products/export
POST   /api/products/:id/upload-image
```

Product shape:

```json
{
  "_id": "product-id",
  "name": "Laptop Pro",
  "sku": "SKU-001",
  "barcode": "1234567890",
  "description": "Product details",
  "category": "category-id",
  "purchasePrice": 50000,
  "sellingPrice": 65000,
  "quantity": 25,
  "reorderLevel": 5,
  "supplier": "supplier-id",
  "image": "https://example.com/image.jpg",
  "status": "active",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

For import/upload endpoints, accept `multipart/form-data`.

### Inventory

```txt
GET  /api/inventory/transactions?page=1&limit=10&search=abc
GET  /api/inventory/transactions/:id
POST /api/inventory/transactions
GET  /api/inventory/audit-logs?page=1&limit=10
GET  /api/inventory/audit-logs/:id
GET  /api/inventory/low-stock
```

Create transaction request:

```json
{
  "product": "product-id",
  "quantity": 10,
  "transactionType": "STOCK_IN",
  "remarks": "Purchase received"
}
```

Transaction response shape:

```json
{
  "_id": "transaction-id",
  "product": {
    "_id": "product-id",
    "name": "Laptop Pro",
    "sku": "SKU-001"
  },
  "quantity": 10,
  "previousStock": 15,
  "newStock": 25,
  "transactionType": "STOCK_IN",
  "remarks": "Purchase received",
  "createdBy": "user-id",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

`product` may be either a product id string or the populated object above. Populated is better for the current UI.

### Users

```txt
GET   /api/users?page=1&limit=10&search=abc
GET   /api/users/:id
PATCH /api/users/profile
GET   /api/users/search?q=abc&page=1&limit=10
POST  /api/users/upload-avatar
```

## CORS Requirements

Allow these origins during local/Docker development:

```txt
http://localhost:5173
http://localhost:3000
http://localhost
```

Allow headers:

```txt
Content-Type
Authorization
```

Allow methods:

```txt
GET,POST,PATCH,DELETE,OPTIONS
```

## Local Development

Frontend:

```bash
npm install
npm run dev
```

Backend:

```bash
npm install
npm run dev
```

Expected local URLs:

```txt
Frontend: http://localhost:5173
Backend:  http://localhost:3001
API:      http://localhost:5173/api -> proxied to http://localhost:3001/api
```

## Docker Layout

Recommended parent folder layout:

```txt
ManageInventoryRoot/
  frontend/
  backend/
  docker-compose.yml
```

The frontend repo already has a compose template that expects the backend at:

```txt
../backend
```

Run from the frontend folder:

```bash
docker compose up --build
```

Docker URLs:

```txt
Gateway:  http://localhost
Frontend: http://localhost:3000
Backend:  http://localhost:3001
MongoDB:  mongodb://root:password@localhost:27017/inventory?authSource=admin
```

Inside Docker, the frontend is built with:

```env
VITE_API_URL=/api
```

The Nginx service proxies:

```txt
/      -> frontend:3000
/api   -> backend:3001/api
```

## Backend Implementation Notes

- Use Express JSON middleware and URL-encoded middleware.
- Mount all routes from a central router under `/api`.
- Use Zod validation on request bodies and query params.
- Use Helmet, rate limiting, Morgan, Winston, and centralized error middleware.
- Hash passwords with bcrypt before saving users.
- Generate access and refresh JWTs separately.
- Return `401` for expired/invalid access tokens.
- Return `403` for valid users without the required role.
- Keep Mongo IDs as strings in API JSON.
- For product/category/supplier lists, always return the paginated response shape.
- For deletes, return a normal success response with no required `data`.

## Quick Backend Health Check

Add this route:

```txt
GET /api/health
```

Response:

```json
{
  "success": true,
  "message": "API healthy",
  "data": {
    "service": "manageinventory-backend"
  },
  "statusCode": 200
}
```

This is optional for the frontend UI, but useful for Docker and deployment checks.
