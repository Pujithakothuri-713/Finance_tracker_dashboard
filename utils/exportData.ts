import { Transaction } from '@/types';

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date);
};

export const exportToCSV = (transactions: Transaction[], filename = 'transactions.csv'): void => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions to export');
    return;
  }

  const headers = ['Date', 'Description', 'Category', 'Amount', 'Type', 'Status'];
  const csvContent = [
    headers.join(','),
    ...transactions.map((t) =>
      [
        formatDate(t.date),
        `"${t.description}"`,
        t.category,
        t.amount.toFixed(2),
        t.type,
        'Completed',
      ].join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (transactions: Transaction[], filename = 'transactions.json'): void => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions to export');
    return;
  }

  const data = {
    exportDate: new Date().toISOString(),
    totalTransactions: transactions.length,
    totalIncome: transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
    transactions: transactions.map((t) => ({
      ...t,
      date: formatDate(t.date),
      formattedAmount: formatCurrency(t.amount),
    })),
  };

  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToXLSX = (transactions: Transaction[], filename = 'transactions.xlsx'): void => {
  // For simplicity, we'll export as CSV with xlsx extension
  // In a real application, you would use a library like 'xlsx' or 'exceljs'
  exportToCSV(transactions, filename);
};
