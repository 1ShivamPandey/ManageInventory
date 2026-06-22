import client from './axios';
import { ApiResponse, PaginatedResponse, User } from '@/types';

export const userAPI = {
  getAll: (params?: any): Promise<PaginatedResponse<User>> =>
    client.get('/users', { params }).then(res => res.data),

  getById: (id: string): Promise<ApiResponse<User>> =>
    client.get(`/users/${id}`).then(res => res.data),

  updateProfile: (data: Partial<User>): Promise<ApiResponse<User>> =>
    client.patch('/users/profile', data).then(res => res.data),

  search: (query: string, params?: any): Promise<PaginatedResponse<User>> =>
    client.get('/users/search', { params: { q: query, ...params } }).then(res => res.data),

  uploadAvatar: (file: File): Promise<ApiResponse<{ avatarUrl: string }>> => {
    const formData = new FormData();
    formData.append('avatar', file);
    return client.post('/users/upload-avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(res => res.data);
  },
};
