import { create } from 'zustand';
import { DashboardStats, ChartData } from '@/types';

interface DashboardState {
  stats: DashboardStats | null;
  inventoryTrend: ChartData[];
  categoryDistribution: ChartData[];
  stockMovement: ChartData[];
  isLoading: boolean;
  error: string | null;

  setStats: (stats: DashboardStats | null) => void;
  setInventoryTrend: (data: ChartData[]) => void;
  setCategoryDistribution: (data: ChartData[]) => void;
  setStockMovement: (data: ChartData[]) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: null,
  inventoryTrend: [],
  categoryDistribution: [],
  stockMovement: [],
  isLoading: false,
  error: null,

  setStats: (stats) => set({ stats }),

  setInventoryTrend: (data) => set({ inventoryTrend: data }),

  setCategoryDistribution: (data) => set({ categoryDistribution: data }),

  setStockMovement: (data) => set({ stockMovement: data }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  reset: () =>
    set({
      stats: null,
      inventoryTrend: [],
      categoryDistribution: [],
      stockMovement: [],
      isLoading: false,
      error: null,
    }),
}));
