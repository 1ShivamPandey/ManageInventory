import client from './axios';
import { ApiResponse, LoginResponse, User } from '@/types';
import { LoginInput, RegisterInput, ChangePasswordInput } from '@schemas/index';

export const authAPI = {
  register: (data: RegisterInput): Promise<ApiResponse<User>> =>
    client.post('/auth/register', data).then(res => res.data),

  login: (data: LoginInput): Promise<ApiResponse<LoginResponse>> =>
    client.post('/auth/login', data).then(res => res.data),

  logout: (): Promise<ApiResponse> =>
    client.post('/auth/logout').then(res => res.data),

  refreshToken: (refreshToken: string): Promise<ApiResponse<{ accessToken: string }>> =>
    client.post('/auth/refresh', { refreshToken }).then(res => res.data),

  currentUser: (): Promise<ApiResponse<User>> =>
    client.get('/auth/me').then(res => res.data),

  changePassword: (data: ChangePasswordInput): Promise<ApiResponse> =>
    client.post('/auth/change-password', data).then(res => res.data),

  forgotPassword: (email: string): Promise<ApiResponse> =>
    client.post('/auth/forgot-password', { email }).then(res => res.data),

  resetPassword: (token: string, password: string): Promise<ApiResponse> =>
    client.post(`/auth/reset-password/${token}`, { password }).then(res => res.data),

  verifyEmail: (token: string): Promise<ApiResponse> =>
    client.post(`/auth/verify-email/${token}`).then(res => res.data),
};
