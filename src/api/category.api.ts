import client from './axios';
import { ApiResponse, PaginatedResponse, Category } from '@/types';
import { CategoryInput } from '@schemas/index';

export const categoryAPI = {
  getAll: (params?: any): Promise<PaginatedResponse<Category>> =>
    client.get('/categories', { params }).then(res => res.data),

  getById: (id: string): Promise<ApiResponse<Category>> =>
    client.get(`/categories/${id}`).then(res => res.data),

  create: (data: CategoryInput): Promise<ApiResponse<Category>> =>
    client.post('/categories', data).then(res => res.data),

  update: (id: string, data: Partial<CategoryInput>): Promise<ApiResponse<Category>> =>
    client.patch(`/categories/${id}`, data).then(res => res.data),

  delete: (id: string): Promise<ApiResponse> =>
    client.delete(`/categories/${id}`).then(res => res.data),

  search: (query: string, params?: any): Promise<PaginatedResponse<Category>> =>
    client.get('/categories/search', { params: { q: query, ...params } }).then(res => res.data),
};
