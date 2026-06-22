import client from './axios';
import { ApiResponse, PaginatedResponse, InventoryTransaction, AuditLog, Product } from '@/types';
import { InventoryTransactionInput } from '@schemas/index';

export const inventoryAPI = {
  getTransactions: (params?: any): Promise<PaginatedResponse<InventoryTransaction>> =>
    client.get('/inventory/transactions', { params }).then(res => res.data),

  getTransactionById: (id: string): Promise<ApiResponse<InventoryTransaction>> =>
    client.get(`/inventory/transactions/${id}`).then(res => res.data),

  createTransaction: (data: InventoryTransactionInput): Promise<ApiResponse<InventoryTransaction>> =>
    client.post('/inventory/transactions', data).then(res => res.data),

  getAuditLogs: (params?: any): Promise<PaginatedResponse<AuditLog>> =>
    client.get('/inventory/audit-logs', { params }).then(res => res.data),

  getAuditLogById: (id: string): Promise<ApiResponse<AuditLog>> =>
    client.get(`/inventory/audit-logs/${id}`).then(res => res.data),

  getLowStockProducts: (): Promise<ApiResponse<Product[]>> =>
    client.get('/inventory/low-stock').then(res => res.data),
};
