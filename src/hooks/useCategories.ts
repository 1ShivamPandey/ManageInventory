import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryAPI } from '@api/category.api';
import { CategoryInput } from '@schemas/index';
import { QUERY_KEYS } from '@constants/index';

export const useCategories = (params?: any) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, params],
    queryFn: () => categoryAPI.getAll(params),
    staleTime: 0,
  });
};

export const useCategoryById = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, id],
    queryFn: () => categoryAPI.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CategoryInput) => categoryAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CategoryInput> }) =>
      categoryAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => categoryAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
    },
  });
};

export const useSearchCategories = (query: string, params?: any) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, 'search', query, params],
    queryFn: () => categoryAPI.search(query, params),
    enabled: !!query,
    staleTime: 1000 * 60 * 5,
  });
};
