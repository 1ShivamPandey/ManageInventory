import { create } from 'zustand';
import { Product } from '@/types';

interface ProductFilter {
  search?: string;
  category?: string;
  status?: string;
  page?: number;
  limit?: number;
}

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  totalProducts: number;
  currentPage: number;
  filter: ProductFilter;

  setProducts: (products: Product[]) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setTotalProducts: (total: number) => void;
  setCurrentPage: (page: number) => void;
  setFilter: (filter: ProductFilter) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  reset: () => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  isLoading: false,
  error: null,
  totalProducts: 0,
  currentPage: 1,
  filter: {},

  setProducts: (products) => set({ products }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  setTotalProducts: (total) => set({ totalProducts: total }),

  setCurrentPage: (page) => set({ currentPage: page }),

  setFilter: (filter) => set({ filter }),

  addProduct: (product) =>
    set((state) => ({
      products: [product, ...state.products],
      totalProducts: state.totalProducts + 1,
    })),

  updateProduct: (id, product) =>
    set((state) => ({
      products: state.products.map((p) =>
        p._id === id ? { ...p, ...product } : p
      ),
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p._id !== id),
      totalProducts: state.totalProducts - 1,
    })),

  reset: () =>
    set({
      products: [],
      isLoading: false,
      error: null,
      totalProducts: 0,
      currentPage: 1,
      filter: {},
    }),
}));
