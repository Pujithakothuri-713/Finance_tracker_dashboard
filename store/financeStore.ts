'use client';

import { create } from 'zustand';
import { FinanceStore, Transaction, DashboardFilters, UserRole } from '@/types';
import { mockTransactions } from '@/data/mockData';

const defaultFilters: DashboardFilters = {
  search: '',
  type: 'all',
  category: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useFinanceStore = create<FinanceStore>((set, get) => ({
  transactions: mockTransactions,
  filters: defaultFilters,
  selectedRole: 'admin',
  notifications: [],

  setTransactions: (transactions) => set({ transactions }),

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [
        ...state.transactions,
        {
          ...transaction,
          id: Date.now().toString(),
        },
      ],
    })),

  updateTransaction: (id, updatedTransaction) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updatedTransaction } : t
      ),
    })),

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),

  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  setSelectedRole: (role: UserRole) => set({ selectedRole: role }),

  addNotification: (notification: { type: string; message: string; icon?: string }) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        { ...notification, id: Date.now().toString() },
      ],
    })),

  removeNotification: (id: string) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  getFilteredTransactions: () => {
    const { transactions, filters } = get();
    let result = [...transactions];

    // Filter by type
    if (filters.type !== 'all') {
      result = result.filter((t) => t.type === filters.type);
    }

    // Filter by category
    if (filters.category !== 'all') {
      result = result.filter((t) => t.category === filters.category);
    }

    // Filter by search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(searchLower) ||
          t.category.toLowerCase().includes(searchLower)
      );
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0;

      if (filters.sortBy === 'date') {
        comparison = a.date.getTime() - b.date.getTime();
      } else if (filters.sortBy === 'amount') {
        comparison = a.amount - b.amount;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  },
}));
