import client from './axios';
import { ApiResponse, PaginatedResponse, Product } from '@/types';
import { ProductInput } from '@schemas/index';

export const productAPI = {
  getAll: (params?: any): Promise<PaginatedResponse<Product>> =>
    client.get('/products', { params }).then(res => res.data),

  getById: (id: string): Promise<ApiResponse<Product>> =>
    client.get(`/products/${id}`).then(res => res.data),

  create: (data: ProductInput): Promise<ApiResponse<Product>> =>
    client.post('/products', data).then(res => res.data),

  update: (id: string, data: Partial<ProductInput>): Promise<ApiResponse<Product>> =>
    client.patch(`/products/${id}`, data).then(res => res.data),

  delete: (id: string): Promise<ApiResponse> =>
    client.delete(`/products/${id}`).then(res => res.data),

  search: (query: string, params?: any): Promise<PaginatedResponse<Product>> =>
    client.get('/products/search', { params: { q: query, ...params } }).then(res => res.data),

  import: (file: File): Promise<ApiResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    return client.post('/products/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(res => res.data);
  },

  export: (): Promise<Blob> =>
    client.get('/products/export', { responseType: 'blob' }).then(res => res.data),

  uploadImage: (productId: string, file: File): Promise<ApiResponse<{ imageUrl: string }>> => {
    const formData = new FormData();
    formData.append('image', file);
    return client.post(`/products/${productId}/upload-image`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(res => res.data);
  },
};
