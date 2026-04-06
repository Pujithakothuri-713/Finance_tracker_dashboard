'use client';

import { useState } from 'react';
import { useFinanceStore } from '@/store/financeStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export function CategoryBreakdown() {
  const { transactions } = useFinanceStore();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Calculate spending by category
  const categorySpending: Record<string, { amount: number; count: number }> = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      if (!categorySpending[t.category]) {
        categorySpending[t.category] = { amount: 0, count: 0 };
      }
      categorySpending[t.category].amount += t.amount;
      categorySpending[t.category].count += 1;
    });

  const categoriesData = Object.entries(categorySpending)
    .sort((a, b) => b[1].amount - a[1].amount)
    .map(([name, data]) => ({
      name,
      amount: data.amount,
      count: data.count,
    }));

  // Get transactions for selected category
  const selectedCategoryTransactions = selectedCategory
    ? transactions.filter(
        (t) => t.type === 'expense' && t.category === selectedCategory
      )
    : [];

  if (selectedCategory) {
    return (
      <Card className="card-transition border-border bg-card">
        <div className="space-y-4 p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className="press-feedback"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              {selectedCategory} Transactions
            </h3>
          </div>

          <div className="space-y-2">
            {selectedCategoryTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="card-hover card-transition flex items-center justify-between rounded-lg bg-muted/50 p-3 sm:p-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {transaction.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>
                <p className="ml-3 text-sm font-semibold text-red-600 dark:text-red-400">
                  -${transaction.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="card-transition border-border bg-card">
      <div className="space-y-4 p-4 sm:p-6">
        <h3 className="text-base font-semibold text-foreground sm:text-lg">
          Spending by Category
        </h3>

        <div className="space-y-2">
          {categoriesData.map((category, index) => {
            const percentage = categoriesData.length > 0
              ? (category.amount / categoriesData.reduce((sum, c) => sum + c.amount, 0)) * 100
              : 0;

            return (
              <Button
                key={category.name}
                variant="ghost"
                onClick={() => setSelectedCategory(category.name)}
                className="card-hover press-feedback w-full justify-between p-3 sm:p-4"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="flex flex-1 items-center gap-3">
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-foreground">
                      {category.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {category.count} transactions
                    </p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-xs font-semibold text-primary">
                      {percentage.toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div className="ml-2 flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    ${category.amount.toFixed(2)}
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
