import client from './axios';
import { ApiResponse, PaginatedResponse, Supplier } from '@/types';
import { SupplierInput } from '@schemas/index';

export const supplierAPI = {
  getAll: (params?: any): Promise<PaginatedResponse<Supplier>> =>
    client.get('/suppliers', { params }).then(res => res.data),

  getById: (id: string): Promise<ApiResponse<Supplier>> =>
    client.get(`/suppliers/${id}`).then(res => res.data),

  create: (data: SupplierInput): Promise<ApiResponse<Supplier>> =>
    client.post('/suppliers', data).then(res => res.data),

  update: (id: string, data: Partial<SupplierInput>): Promise<ApiResponse<Supplier>> =>
    client.patch(`/suppliers/${id}`, data).then(res => res.data),

  delete: (id: string): Promise<ApiResponse> =>
    client.delete(`/suppliers/${id}`).then(res => res.data),

  search: (query: string, params?: any): Promise<PaginatedResponse<Supplier>> =>
    client.get('/suppliers/search', { params: { q: query, ...params } }).then(res => res.data),
};
