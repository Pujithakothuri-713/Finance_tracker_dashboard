export type TransactionType = 'income' | 'expense';
export type UserRole = 'viewer' | 'admin';

export interface Transaction {
  id: string;
  date: Date;
  description: string;
  category: string;
  amount: number;
  type: TransactionType;
}

export interface DashboardFilters {
  search: string;
  type: TransactionType | 'all';
  category: string | 'all';
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

export interface Notification {
  id: string;
  type: 'alert' | 'success' | 'warning' | 'insight';
  message: string;
  icon?: string;
}

export interface FinanceStore {
  transactions: Transaction[];
  filters: DashboardFilters;
  selectedRole: UserRole;
  notifications: Notification[];
  
  // Actions
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<DashboardFilters>) => void;
  resetFilters: () => void;
  setSelectedRole: (role: UserRole) => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  
  // Computed
  getFilteredTransactions: () => Transaction[];
}
