import client from './axios';
import { ApiResponse, DashboardStats, ChartData, InventoryTransaction } from '@/types';

export const dashboardAPI = {
  getStats: (): Promise<ApiResponse<DashboardStats>> =>
    client.get('/dashboard/stats').then(res => res.data),

  getInventoryTrend: (days?: number): Promise<ApiResponse<ChartData[]>> =>
    client.get('/dashboard/inventory-trend', { params: { days } }).then(res => res.data),

  getCategoryDistribution: (): Promise<ApiResponse<ChartData[]>> =>
    client.get('/dashboard/category-distribution').then(res => res.data),

  getStockMovement: (days?: number): Promise<ApiResponse<ChartData[]>> =>
    client.get('/dashboard/stock-movement', { params: { days } }).then(res => res.data),

  getRecentTransactions: (limit?: number): Promise<ApiResponse<InventoryTransaction[]>> =>
    client.get('/dashboard/recent-transactions', { params: { limit } }).then(res => res.data),
};
