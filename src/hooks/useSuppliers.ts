import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supplierAPI } from '@api/supplier.api';
import { SupplierInput } from '@schemas/index';
import { QUERY_KEYS } from '@constants/index';

export const useSuppliers = (params?: any) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SUPPLIERS, params],
    queryFn: () => supplierAPI.getAll(params),
    staleTime: 0,
  });
};

export const useSupplierById = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SUPPLIERS, id],
    queryFn: () => supplierAPI.getById(id),
    enabled: !!id,
    staleTime: 0,
  });
};

export const useCreateSupplier = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SupplierInput) => supplierAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SUPPLIERS] });
    },
  });
};

export const useUpdateSupplier = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<SupplierInput> }) =>
      supplierAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SUPPLIERS] });
    },
  });
};

export const useDeleteSupplier = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => supplierAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SUPPLIERS] });
    },
  });
};

export const useSearchSuppliers = (query: string, params?: any) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SUPPLIERS, 'search', query, params],
    queryFn: () => supplierAPI.search(query, params),
    enabled: !!query,
    staleTime: 0,
  });
};
