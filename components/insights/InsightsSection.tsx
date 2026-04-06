'use client';

import { useFinanceStore } from '@/store/financeStore';
import { Card } from '@/components/ui/card';
import { TrendingDown, DollarSign, Target, BarChart3, AlertTriangle, Lightbulb } from 'lucide-react';

function formatCurrency(value: number) {
  const currencyMap: { [key: string]: string } = {
    INR: 'en-IN',
    USD: 'en-US',
    EUR: 'en-DE',
    GBP: 'en-GB',
  };

  return new Intl.NumberFormat(currencyMap['INR'] || 'en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(value);
}

export function InsightsSection() {
  const { transactions } = useFinanceStore();

  // Get current month and last month
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  // Filter transactions by month
  const currentMonthTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.date);
    return (
      transactionDate.getMonth() === currentMonth &&
      transactionDate.getFullYear() === currentYear
    );
  });

  const lastMonthTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.date);
    return (
      transactionDate.getMonth() === lastMonth &&
      transactionDate.getFullYear() === lastMonthYear
    );
  });

  // Calculate spending by category
  const categorySpending: Record<string, number> = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

  const highestSpendingCategory = Object.entries(categorySpending).sort((a, b) => b[1] - a[1])[0];

  // Calculate monthly spending
  const currentMonthExpenses = currentMonthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthExpenses = lastMonthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const currentMonthIncome = currentMonthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthIncome = lastMonthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyChange =
    lastMonthExpenses === 0
      ? currentMonthExpenses > 0
        ? 100
        : 0
      : ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;

  // Calculate savings (Income - Expenses)
  const currentMonthSavings = currentMonthIncome - currentMonthExpenses;
  const lastMonthSavings = lastMonthIncome - lastMonthExpenses;
  const savingsChange = lastMonthSavings === 0 
    ? currentMonthSavings > 0 ? 100 : 0
    : ((currentMonthSavings - lastMonthSavings) / lastMonthSavings) * 100;

  // Find highest spending day
  const daySpending: Record<string, number> = {};
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  currentMonthTransactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      const date = new Date(t.date);
      const dayName = dayNames[date.getDay()];
      daySpending[dayName] = (daySpending[dayName] || 0) + t.amount;
    });

  const highestSpendingDay = Object.entries(daySpending).sort((a, b) => b[1] - a[1])[0];

  // Calculate income by category
  const incomeByCategory: Record<string, number> = {};
  transactions
    .filter((t) => t.type === 'income')
    .forEach((t) => {
      incomeByCategory[t.category] = (incomeByCategory[t.category] || 0) + t.amount;
    });

  const highestIncomeCategory = Object.entries(incomeByCategory).sort((a, b) => b[1] - a[1])[0];

  // Average transaction amount
  const avgTransaction = transactions.length > 0 
    ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
    : 0;

  return (
    <Card className="animate-slide-up border-border bg-card">
      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        <h2 className="text-base font-semibold text-foreground sm:text-lg">Insights</h2>

        <div className="animate-stagger-container space-y-3 sm:space-y-4">
          {/* Savings Comparison Message */}
          {lastMonthSavings > 0 && (
            <div className="card-enhanced-hover card-shadow-transition flex items-start gap-3 rounded-lg bg-green-50 dark:bg-green-950/30 p-3 sm:gap-4 sm:p-4 border border-green-200 dark:border-green-800">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-green-200 dark:bg-green-800 sm:h-10 sm:w-10">
                <TrendingDown className="h-4 w-4 sm:h-5 sm:w-5 text-green-700 dark:text-green-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-green-700 dark:text-green-300 sm:text-sm">Good News!</p>
                <p className="text-sm font-semibold text-foreground break-words sm:text-base">
                  {savingsChange > 0 
                    ? `You saved ${formatCurrency(Math.abs(currentMonthSavings - lastMonthSavings))} more this month!`
                    : `You saved ${formatCurrency(currentMonthSavings)} this month`
                  }
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {savingsChange > 0 ? '+' : ''}{savingsChange.toFixed(1)}% increase from last month
                </p>
              </div>
            </div>
          )}

          {/* Highest Income Source */}
          {highestIncomeCategory && (
            <div className="card-enhanced-hover card-shadow-transition flex items-start gap-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 p-3 sm:gap-4 sm:p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-200 dark:bg-blue-800 sm:h-10 sm:w-10">
                <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-blue-700 dark:text-blue-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-300 sm:text-sm">Top Income Source</p>
                <p className="text-sm font-semibold text-foreground break-words sm:text-base">
                  Your highest income is through {highestIncomeCategory[0]}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatCurrency(highestIncomeCategory[1])} earned this month
                </p>
              </div>
            </div>
          )}

          {/* Monthly Comparison */}
          <div className="card-enhanced-hover card-shadow-transition flex items-start gap-3 rounded-lg bg-muted/50 p-3 sm:gap-4 sm:p-4">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/20 sm:h-10 sm:w-10">
              <Target className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">Monthly Comparison</p>
              <p className="text-sm font-semibold text-foreground break-words sm:text-base">
                {formatCurrency(currentMonthExpenses)} spent this month
              </p>
              <p
                className={`text-xs font-medium mt-1 sm:text-sm ${
                  monthlyChange > 0
                    ? 'text-red-600 dark:text-red-400'
                    : monthlyChange < 0
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-muted-foreground'
                }`}
              >
                {monthlyChange > 0 
                  ? `${monthlyChange.toFixed(1)}% more than last month`
                  : monthlyChange < 0
                    ? `${Math.abs(monthlyChange).toFixed(1)}% less than last month`
                    : 'Same as last month'
                }
              </p>
            </div>
          </div>

          {/* Average Transaction */}
          <div className="card-enhanced-hover card-shadow-transition flex items-start gap-3 rounded-lg bg-muted/50 p-3 sm:gap-4 sm:p-4">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent/20 sm:h-10 sm:w-10">
              <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">Average Transaction</p>
              <p className="text-sm font-semibold text-foreground break-words sm:text-base">{formatCurrency(avgTransaction)}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Across {transactions.length} total transactions
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
