import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productAPI } from '@api/product.api';
import { ProductInput } from '@schemas/index';
import { QUERY_KEYS } from '@constants/index';
import { useProductStore } from '@store/product.store';

export const useProducts = (params?: any) => {
  const { setProducts, setTotalProducts } = useProductStore();
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, params],
    queryFn: async () => {
      const response = await productAPI.getAll(params);
      setProducts(response.data);
      setTotalProducts(response.pagination.total);
      return response;
    },
    staleTime: 0,
  });
};

export const useProductById = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, id],
    queryFn: () => productAPI.getById(id),
    enabled: !!id,
    staleTime: 0,
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ProductInput) => productAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ProductInput> }) =>
      productAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => productAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useSearchProducts = (query: string, params?: any) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, 'search', query, params],
    queryFn: () => productAPI.search(query, params),
    enabled: !!query,
    staleTime: 0,
  });
};

export const useImportProducts = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => productAPI.import(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useExportProducts = () => {
  return useMutation({
    mutationFn: () => productAPI.export(),
  });
};

export const useUploadProductImage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) =>
      productAPI.uploadImage(id, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};
