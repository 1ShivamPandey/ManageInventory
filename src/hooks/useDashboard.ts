import { useQuery } from '@tanstack/react-query';
import { dashboardAPI } from '@api/dashboard.api';
import { QUERY_KEYS } from '@constants/index';
import { useDashboardStore } from '@store/dashboard.store';

export const useDashboardStats = () => {
  const { setStats } = useDashboardStore();
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD, 'stats'],
    queryFn: async () => {
      const response = await dashboardAPI.getStats();
      if (response.data) {
        setStats(response.data);
      }
      return response;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useInventoryTrend = (days?: number) => {
  const { setInventoryTrend } = useDashboardStore();
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD, 'inventory-trend', days],
    queryFn: async () => {
      const response = await dashboardAPI.getInventoryTrend(days);
      if (response.data) {
        setInventoryTrend(response.data);
      }
      return response;
    },
    staleTime: 1000 * 60 * 10,
  });
};

export const useCategoryDistribution = () => {
  const { setCategoryDistribution } = useDashboardStore();
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD, 'category-distribution'],
    queryFn: async () => {
      const response = await dashboardAPI.getCategoryDistribution();
      if (response.data) {
        setCategoryDistribution(response.data);
      }
      return response;
    },
    staleTime: 1000 * 60 * 10,
  });
};

export const useStockMovement = (days?: number) => {
  const { setStockMovement } = useDashboardStore();
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD, 'stock-movement', days],
    queryFn: async () => {
      const response = await dashboardAPI.getStockMovement(days);
      if (response.data) {
        setStockMovement(response.data);
      }
      return response;
    },
    staleTime: 1000 * 60 * 10,
  });
};

export const useRecentTransactions = (limit?: number) => {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD, 'recent-transactions', limit],
    queryFn: () => dashboardAPI.getRecentTransactions(limit),
    staleTime: 1000 * 60 * 5,
  });
};
