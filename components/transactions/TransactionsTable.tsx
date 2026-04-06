'use client';

import { useFinanceStore } from '@/store/financeStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(value);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
}

export function TransactionsTable() {
  const { selectedRole, deleteTransaction, getFilteredTransactions } = useFinanceStore();
  const transactions = getFilteredTransactions();

  if (transactions.length === 0) {
    return (
      <Card className="card-transition border-border bg-card">
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-lg text-muted-foreground">No transactions found</p>
          <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="card-transition border-border bg-card">
      <div className="overflow-x-auto scrollbar-hide">
        <div className="min-w-full inline-block">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 py-3 text-left text-xs font-semibold text-foreground sm:px-6 sm:text-sm">Date</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-foreground sm:px-6 sm:text-sm">
                  Description
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-foreground sm:px-6 sm:text-sm">
                  Category
                </th>
                <th className="px-3 py-3 text-right text-xs font-semibold text-foreground sm:px-6 sm:text-sm">Amount</th>
                <th className="px-3 py-3 text-center text-xs font-semibold text-foreground sm:px-6 sm:text-sm">Type</th>
                {selectedRole === 'admin' && (
                  <th className="px-3 py-3 text-center text-xs font-semibold text-foreground sm:px-6 sm:text-sm">
                    Action
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="animate-fade-in card-transition border-b border-border hover:bg-muted/50">
                  <td className="px-3 py-4 text-xs text-foreground sm:px-6 sm:text-sm">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-3 py-4 text-xs text-foreground sm:px-6 sm:text-sm">{transaction.description}</td>
                  <td className="px-3 py-4 text-xs text-muted-foreground sm:px-6 sm:text-sm">{transaction.category}</td>
                  <td className="px-3 py-4 text-right text-xs font-medium text-foreground sm:px-6 sm:text-sm">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-3 py-4 text-center text-xs sm:px-6 sm:text-sm">
                    <span
                      className={`inline-block rounded-full px-2 py-1 text-xs font-medium sm:px-3 ${
                        transaction.type === 'income'
                          ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                          : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </span>
                  </td>
                  {selectedRole === 'admin' && (
                    <td className="px-3 py-4 text-center sm:px-6">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteTransaction(transaction.id)}
                        className="press-feedback state-transition icon-hover-rotate hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4 transition-transform duration-300" />
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="block px-3 py-2 text-center text-xs text-muted-foreground sm:hidden">
        Scroll horizontally to see all columns
      </div>
    </Card>
  );
}
