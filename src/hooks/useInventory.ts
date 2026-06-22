import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inventoryAPI } from '@api/inventory.api';
import { InventoryTransactionInput } from '@schemas/index';
import { QUERY_KEYS } from '@constants/index';
import { useInventoryStore } from '@store/inventory.store';

export const useInventoryTransactions = (params?: any) => {
  const { setTransactions } = useInventoryStore();
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, params],
    queryFn: async () => {
      const response = await inventoryAPI.getTransactions(params);
      setTransactions(response.data);
      return response;
    },
    staleTime: 0,
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: InventoryTransactionInput) =>
      inventoryAPI.createTransaction(data),
    onSuccess: () => {
      // Refresh transactions list immediately
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      // Also refresh products since quantities change after a transaction
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};

export const useAuditLogs = (params?: any) => {
  const { setAuditLogs } = useInventoryStore();
  return useQuery({
    queryKey: [QUERY_KEYS.AUDIT_LOGS, params],
    queryFn: async () => {
      const response = await inventoryAPI.getAuditLogs(params);
      setAuditLogs(response.data);
      return response;
    },
    staleTime: 0,
  });
};

export const useLowStockProducts = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, 'low-stock'],
    queryFn: () => inventoryAPI.getLowStockProducts(),
    staleTime: 0,
  });
};
