import { z } from 'zod';

// Auth Schemas
export const RegisterSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').regex(/[A-Z]/, 'Password must contain uppercase').regex(/[0-9]/, 'Password must contain numbers').regex(/[!@#$%^&*]/, 'Password must contain special characters'),
  role: z.enum(['admin', 'manager', 'staff']),
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters').regex(/[A-Z]/, 'Password must contain uppercase').regex(/[0-9]/, 'Password must contain numbers').regex(/[!@#$%^&*]/, 'Password must contain special characters'),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

// Category Schemas
export const CategorySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters'),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional(),
  status: z.enum(['active', 'inactive']).optional(),
});

// Supplier Schemas
export const SupplierSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[0-9\-\+\(\)\s]+$/, 'Invalid phone number'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  gstNumber: z.string().optional(),
});

// Product Schemas
export const ProductSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  sku: z.string().min(1, 'SKU is required'),
  barcode: z.string().min(1, 'Barcode is required'),
  description: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  purchasePrice: z.number().min(0, 'Purchase price cannot be negative'),
  sellingPrice: z.number().min(0, 'Selling price cannot be negative'),
  quantity: z.number().min(0, 'Quantity cannot be negative').int(),
  reorderLevel: z.number().min(0, 'Reorder level cannot be negative').int(),
  supplier: z.string().min(1, 'Supplier is required'),
  status: z.enum(['active', 'inactive']).optional(),
});

// Inventory Transaction Schemas
export const InventoryTransactionSchema = z.object({
  product: z.string().min(1, 'Product is required'),
  quantity: z.number().min(1, 'Quantity must be greater than 0'),
  transactionType: z.enum(['STOCK_IN', 'STOCK_OUT', 'ADJUSTMENT', 'RETURN']),
  remarks: z.string().optional(),
});

// Pagination Schema
export const PaginationSchema = z.object({
  page: z.number().min(1, 'Page must be at least 1').default(1),
  limit: z.number().min(1, 'Limit must be at least 1').max(100, 'Limit cannot exceed 100').default(10),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// Export types from schemas
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;
export type CategoryInput = z.infer<typeof CategorySchema>;
export type SupplierInput = z.infer<typeof SupplierSchema>;
export type ProductInput = z.infer<typeof ProductSchema>;
export type InventoryTransactionInput = z.infer<typeof InventoryTransactionSchema>;
export type PaginationInput = z.infer<typeof PaginationSchema>;
