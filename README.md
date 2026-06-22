# ManageInventory - Inventory Management System

A comprehensive, full-stack inventory management system built with modern web technologies. This project provides a complete solution for managing products, categories, suppliers, inventory transactions, and audit logs.

## 🚀 Features

### Core Features
- **Authentication & Authorization**: Multi-role support (Admin, Manager, Staff)
- **Dashboard**: Real-time inventory analytics with interactive charts
- **Product Management**: Full CRUD operations with image uploads
- **Category Management**: Organize products into categories
- **Supplier Management**: Manage supplier information
- **Inventory Transactions**: Track stock movements (IN, OUT, ADJUSTMENT, RETURN)
- **Audit Logs**: Complete audit trail for all operations
- **Low Stock Alerts**: Automatic notifications for low inventory items
- **Role-Based Access Control**: Granular permission management

### Tech Stack

**Frontend**:
- React 19 with TypeScript
- Vite (Fast build tool)
- Tailwind CSS (Styling)
- React Router v6 (Routing)
- TanStack Query (Server state)
- Zustand (Client state)
- React Hook Form + Zod (Forms & validation)
- Recharts (Data visualization)
- Axios (HTTP client)
- Lucide React (Icons)

**Backend** (Ready for integration):
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt (Password hashing)
- Winston (Logging)
- Helmet (Security)

**DevOps**:
- Docker & Docker Compose
- Nginx (Reverse proxy)
- Git/GitHub

## 📦 Installation

### Prerequisites
- Node.js v18 or higher
- npm or yarn
- Git

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd ManageInventory
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment configuration**
```bash
cp .env.example .env.local
```

4. **Edit `.env.local`** and configure your API URL:
```env
VITE_API_URL=http://localhost:3001/api
```

5. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 📁 Project Structure

```
src/
├── app/
│   ├── router/          # Route configurations
│   ├── providers/       # Context providers (React Query)
│   └── store/          # Zustand state management
├── pages/              # Page components
│   ├── auth/           # Login, Register pages
│   ├── dashboard/      # Dashboard with charts
│   ├── products/       # Product management
│   ├── categories/     # Category management
│   ├── suppliers/      # Supplier management
│   ├── inventory/      # Inventory transactions
│   └── settings/       # User settings
├── components/         # Reusable components
│   ├── common/         # Common components (EmptyState, Paginator, etc.)
│   ├── forms/          # Form components
│   ├── tables/         # Table components
│   ├── charts/         # Chart components
│   ├── layout/         # Layout components (Sidebar, Navbar)
│   └── ui/             # UI primitives (Button, Input, Card, etc.)
├── hooks/              # Custom React hooks
│   ├── useAuth.ts      # Authentication hooks
│   ├── useProducts.ts  # Product operations
│   ├── useCategories.ts # Category operations
│   ├── useSuppliers.ts # Supplier operations
│   ├── useInventory.ts # Inventory operations
│   └── useDashboard.ts # Dashboard data
├── api/                # API client functions
│   ├── axios.ts        # Axios instance with interceptors
│   ├── auth.api.ts     # Auth endpoints
│   ├── product.api.ts  # Product endpoints
│   ├── category.api.ts # Category endpoints
│   ├── supplier.api.ts # Supplier endpoints
│   ├── inventory.api.ts # Inventory endpoints
│   ├── dashboard.api.ts # Dashboard endpoints
│   └── user.api.ts     # User endpoints
├── types/              # TypeScript type definitions
├── schemas/            # Zod validation schemas
├── constants/          # Application constants
├── utils/              # Utility functions
│   ├── errors.ts       # Error handling
│   ├── storage.ts      # Token & user storage
│   ├── formatters.ts   # Data formatting
│   └── helpers.ts      # Helper utilities
├── layouts/            # Layout components
├── styles/             # Global styles
└── main.tsx            # Application entry point
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_URL | Backend API base URL | http://localhost:3001/api |

## 🔌 API Integration

The frontend is configured to work seamlessly with a Node.js/Express backend. The API client includes:

- **Automatic token refresh**: Handles JWT token expiration
- **Request interceptors**: Adds authorization headers
- **Error handling**: Comprehensive error responses
- **Base URL configuration**: Easy to configure for different environments

### API Endpoints Used

**Authentication**:
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `POST /auth/refresh` - Refresh token
- `GET /auth/me` - Get current user
- `POST /auth/change-password` - Change password

**Products**:
- `GET /products` - List products (paginated)
- `GET /products/:id` - Get product details
- `POST /products` - Create product
- `PATCH /products/:id` - Update product
- `DELETE /products/:id` - Delete product
- `GET /products/search` - Search products

**Categories**:
- `GET /categories` - List categories
- `POST /categories` - Create category
- `PATCH /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

**Suppliers**:
- `GET /suppliers` - List suppliers
- `POST /suppliers` - Create supplier
- `PATCH /suppliers/:id` - Update supplier
- `DELETE /suppliers/:id` - Delete supplier

**Inventory**:
- `GET /inventory/transactions` - List transactions
- `POST /inventory/transactions` - Create transaction
- `GET /inventory/audit-logs` - List audit logs
- `GET /inventory/low-stock` - Get low stock products

**Dashboard**:
- `GET /dashboard/stats` - Get dashboard statistics
- `GET /dashboard/inventory-trend` - Inventory trend data
- `GET /dashboard/category-distribution` - Category distribution
- `GET /dashboard/stock-movement` - Stock movement data

## 🎨 UI Components

### Available Components

**UI Components**:
- `Button` - Primary, secondary, danger, outline variants
- `Input` - Text input with validation
- `Select` - Dropdown select
- `Textarea` - Multi-line text area
- `Card` - Container component
- `Alert` - Success, error, warning, info alerts
- `Badge` - Status badges
- `Loader` - Loading spinner

**Common Components**:
- `EmptyState` - Empty state placeholder
- `Paginator` - Pagination controls
- `ConfirmDialog` - Confirmation modal

**Layout Components**:
- `Sidebar` - Navigation sidebar
- `Navbar` - Top navigation bar
- `DashboardLayout` - Main dashboard layout
- `AuthLayout` - Authentication pages layout

## 🔐 Authentication Flow

1. User logs in with credentials
2. Backend validates and returns `accessToken` and `refreshToken`
3. Tokens stored in cookies (secure HTTP-only)
4. Subsequent requests include `Authorization: Bearer {accessToken}` header
5. If token expires, automatic refresh using `refreshToken`
6. User redirected to login if refresh fails

## 📊 State Management

**Zustand Stores**:
- `authStore` - Authentication state
- `productStore` - Product state
- `inventoryStore` - Inventory transactions & audit logs
- `dashboardStore` - Dashboard data

**TanStack Query**:
- Caches server state
- Handles invalidation
- Provides loading/error states

## 🎯 Validation

Form validation uses Zod schemas for type-safe validation:
- Login/Register forms
- Product forms
- Category forms
- Supplier forms
- Transaction forms

## 🌐 Deployment

### Frontend Deployment Options

**Vercel** (Recommended):
```bash
npm install -g vercel
vercel
```

**Netlify**:
```bash
npm run build
# Deploy the dist folder
```

**Docker**:
```bash
docker build -t manageinventory-frontend .
docker run -p 3000:3000 manageinventory-frontend
```

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use consistent naming conventions
- Keep components focused and reusable

### Git Workflow
```bash
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

### Component Structure
```tsx
// Use functional components
const MyComponent = () => {
  // Hooks
  const data = useData();

  // State
  const [state, setState] = useState();

  // Effects
  useEffect(() => {}, []);

  // Render
  return <div></div>;
};

export default MyComponent;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For issues, questions, or suggestions:
- Create an issue on GitHub
- Contact the development team
- Check documentation

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TanStack Query](https://tanstack.com/query)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

## 🚀 Future Enhancements

- [ ] Dark mode support
- [ ] CSV import/export for products
- [ ] Advanced analytics & reporting
- [ ] Multi-warehouse support
- [ ] Barcode scanning
- [ ] Mobile app (React Native)
- [ ] Real-time notifications
- [ ] Advanced search filters
- [ ] Role & permission customization
- [ ] API rate limiting

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
