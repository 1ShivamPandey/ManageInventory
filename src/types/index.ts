export type UserRole = 'admin' | 'manager' | 'staff';

export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  _id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Supplier {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gstNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  _id: string;
  name: string;
  sku: string;
  barcode: string;
  description: string;
  category: string | { _id: string; name: string; status: string };
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  reorderLevel: number;
  supplier: string | { _id: string; name: string; email: string; phone: string };
  image?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export type TransactionType = 'STOCK_IN' | 'STOCK_OUT' | 'ADJUSTMENT' | 'RETURN';

export interface InventoryTransaction {
  _id: string;
  product: string | Pick<Product, '_id' | 'name' | 'sku'>;
  quantity: number;
  previousStock: number;
  newStock: number;
  transactionType: TransactionType;
  remarks?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  _id: string;
  action: string;
  module: string;
  performedBy: string;
  metadata: Record<string, any>;
  timestamp: Date;
  createdAt: Date;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  statusCode: number;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  success: false;
  message: string;
  statusCode: number;
  errors?: ValidationError[];
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  lowStockProducts: number;
  stockValue: number;
  todaysTransactions: number;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}
