import { create } from 'zustand';
import { InventoryTransaction, AuditLog } from '@/types';

interface InventoryState {
  transactions: InventoryTransaction[];
  auditLogs: AuditLog[];
  isLoading: boolean;
  error: string | null;

  setTransactions: (transactions: InventoryTransaction[]) => void;
  setAuditLogs: (logs: AuditLog[]) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addTransaction: (transaction: InventoryTransaction) => void;
  addAuditLog: (log: AuditLog) => void;
  reset: () => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  transactions: [],
  auditLogs: [],
  isLoading: false,
  error: null,

  setTransactions: (transactions) => set({ transactions }),

  setAuditLogs: (logs) => set({ auditLogs: logs }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
    })),

  addAuditLog: (log) =>
    set((state) => ({
      auditLogs: [log, ...state.auditLogs],
    })),

  reset: () =>
    set({
      transactions: [],
      auditLogs: [],
      isLoading: false,
      error: null,
    }),
}));
