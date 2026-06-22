# ManageInventory - Setup & Development Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack Details](#tech-stack-details)
3. [Local Development Setup](#local-development-setup)
4. [Backend Integration](#backend-integration)
5. [Deployment Guide](#deployment-guide)
6. [Troubleshooting](#troubleshooting)

## Project Overview

ManageInventory is a professional inventory management system designed for small to medium-sized businesses. It provides comprehensive tools for:

- Product lifecycle management
- Inventory tracking and optimization
- Supplier relationship management
- Financial tracking (purchase vs selling prices)
- Audit compliance through detailed logging
- Role-based access control

### Architecture

The application follows a modern, scalable architecture:

```
┌─────────────────────────────────────────────────────┐
│           React Frontend (This Project)             │
│  - Vite (Development Server)                        │
│  - React 19 (UI Framework)                          │
│  - TypeScript (Type Safety)                         │
│  - Tailwind CSS (Styling)                           │
└────────────────┬────────────────────────────────────┘
                 │ HTTP/REST
                 ↓
┌─────────────────────────────────────────────────────┐
│        Express.js Backend (To be Built)             │
│  - Node.js Runtime                                  │
│  - MongoDB Database                                 │
│  - JWT Authentication                              │
│  - REST API                                         │
└─────────────────────────────────────────────────────┘
```

## Tech Stack Details

### Frontend Stack

#### React 19
- Latest React version with improved performance
- Server components ready (for future SSR)
- Enhanced hooks API
- Better error handling

#### Vite
- Near-instant HMR (Hot Module Replacement)
- Lightning-fast build times
- Optimized production builds
- Native ES modules

#### TypeScript
- Full type safety across the application
- Better IDE support and autocompletion
- Catches errors at compile time
- Improved code maintainability

#### Tailwind CSS
- Utility-first CSS framework
- Pre-built components
- Responsive design built-in
- Dark mode support ready

#### TanStack Query (React Query)
- Server state management
- Automatic caching
- Background refetching
- Query invalidation
- Pagination support

#### Zustand
- Lightweight state management
- Simple API
- DevTools support
- Middleware support

#### React Hook Form
- Performant forms
- Minimal re-renders
- Validation integration
- Custom error handling

#### Zod
- TypeScript-first schema validation
- Runtime type checking
- Chainable validators
- Custom error messages

#### Recharts
- React-powered charting library
- Responsive by default
- Composable components
- Multiple chart types

#### Axios
- Promise-based HTTP client
- Request/response interceptors
- Timeout handling
- Global error handling

### Development Tools

#### ESLint
- Code quality enforcement
- React best practices
- TypeScript linting
- Customizable rules

#### TypeScript Compiler
- Type checking
- Code generation
- Incremental builds
- Emit files

## Local Development Setup

### Step 1: Prerequisites Check

```bash
# Check Node.js version (should be v18+)
node --version

# Check npm version
npm --version

# Check git
git --version
```

### Step 2: Repository Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/ManageInventory.git
cd ManageInventory

# Create a new branch for development
git checkout -b develop
```

### Step 3: Install Dependencies

```bash
# Install all dependencies
npm install

# Verify installation
npm list
```

### Step 4: Environment Configuration

```bash
# Create environment file
cp .env.example .env.local

# Edit .env.local with your settings
# VITE_API_URL=http://localhost:3001/api
```

### Step 5: Start Development Server

```bash
# Start Vite dev server with hot reload
npm run dev

# The app will be available at:
# Local: http://localhost:5173/
# Network: http://172.x.x.x:5173/
```

### Step 6: Verify Setup

1. Open browser and navigate to `http://localhost:5173`
2. You should see the login page
3. Check browser console for any errors
4. Open DevTools (F12) to verify network requests

## Backend Integration

### API Contract

The frontend expects the backend to provide the following API:

#### Authentication Endpoints

```
POST /api/auth/register
Body: { firstName, lastName, email, password, role }
Response: { user, accessToken, refreshToken }

POST /api/auth/login
Body: { email, password }
Response: { user, accessToken, refreshToken }

POST /api/auth/logout
Response: { message }

POST /api/auth/refresh
Body: { refreshToken }
Response: { accessToken }

GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { user }

POST /api/auth/change-password
Body: { currentPassword, newPassword }
Response: { message }
```

#### Product Endpoints

```
GET /api/products?page=1&limit=10&search=...
Response: { data: [], pagination: {...} }

POST /api/products
Body: { name, sku, barcode, description, ... }
Response: { data: {...} }

PATCH /api/products/:id
Body: { ...updatedFields }
Response: { data: {...} }

DELETE /api/products/:id
Response: { message }
```

### Backend Setup (Node.js/Express)

The backend repository should follow this structure:

```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   ├── environment.ts
│   │   └── logger.ts
│   ├── modules/
│   │   ├── auth/
│   │   ├── product/
│   │   ├── category/
│   │   ├── supplier/
│   │   ├── inventory/
│   │   └── audit/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
├── package.json
├── tsconfig.json
└── .env
```

### Connecting to Backend

1. Update `.env.local` with your backend URL:
```env
VITE_API_URL=http://localhost:3001/api
```

2. For production, use your deployed backend URL:
```env
VITE_API_URL=https://api.yourdomain.com/api
```

3. The axios client will automatically:
   - Add `Authorization` headers
   - Handle token refresh
   - Manage CORS
   - Log requests/responses

## Deployment Guide

### Build for Production

```bash
# Create optimized build
npm run build

# The dist/ folder contains the production files
# Contents should be served by a web server
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# VITE_API_URL=your-production-api-url
```

### Deploy to Netlify

```bash
# Build locally
npm run build

# Connect GitHub repository to Netlify
# Configure build command: npm run build
# Configure publish directory: dist

# Set environment variable in Netlify dashboard
# VITE_API_URL=your-production-api-url
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ENV VITE_API_URL=http://api:3001/api

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "preview"]
```

```bash
# Build image
docker build -t manageinventory-frontend .

# Run container
docker run -p 3000:3000 \
  -e VITE_API_URL=http://backend:3001/api \
  manageinventory-frontend
```

## Troubleshooting

### Issue: "Cannot find module" errors

**Solution**: Clear node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5173 already in use

**Solution**: Use a different port
```bash
npm run dev -- --port 3000
```

### Issue: API requests failing with CORS error

**Solution**: Configure backend CORS headers
```javascript
// Backend app.js
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### Issue: TypeScript errors after pull

**Solution**: Rebuild and reinstall
```bash
npm run build
npm run lint --fix
```

### Issue: Hot reload not working

**Solution**: Check if HMR configuration is correct
```javascript
// vite.config.js
export default {
  server: {
    hmr: {
      host: 'localhost',
      port: 5173
    }
  }
}
```

### Issue: Blank page or infinite loading

**Solution**: Check console for errors and verify API connection
- Open DevTools (F12)
- Check Console tab for JavaScript errors
- Check Network tab for failed API calls
- Verify backend is running and accessible

## Performance Optimization

### Code Splitting

Components are lazy-loaded to reduce initial bundle size:
```tsx
const DashboardPage = lazy(() => import('@pages/dashboard/DashboardPage'));
```

### State Management Optimization

Use Zustand for client state and TanStack Query for server state:
```tsx
// Client state with Zustand
const { user } = useAuthStore();

// Server state with TanStack Query
const { data } = useQuery({ queryKey, queryFn });
```

### Image Optimization

Consider using Next.js Image component or optimize images:
```bash
# Optimize images
npx imagemin src/assets/images/* --out-dir=src/assets/images
```

## Security Best Practices

1. **Never commit `.env` files** - use `.env.example` instead
2. **Store sensitive data securely** - use secure cookies for tokens
3. **Validate all inputs** - use Zod schemas
4. **Sanitize outputs** - prevent XSS attacks
5. **Use HTTPS** in production
6. **Implement CORS** correctly
7. **Rate limit API** calls
8. **Use Content Security Policy** headers

## Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Best Practices](https://react.dev)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TanStack Query Documentation](https://tanstack.com/query/latest)

---

For more help, check the main [README.md](./README.md) or create an issue on GitHub.
