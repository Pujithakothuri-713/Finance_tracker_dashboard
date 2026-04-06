'use client';

import { useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { DashboardCards } from '@/components/dashboard/DashboardCards';
import { BalanceTrendChart } from '@/components/dashboard/BalanceTrendChart';
import { SpendingBreakdownChart } from '@/components/dashboard/SpendingBreakdownChart';
import { CategoryBreakdown } from '@/components/dashboard/CategoryBreakdown';
import { TransactionsToolbar } from '@/components/transactions/TransactionsToolbar';
import { TransactionsTable } from '@/components/transactions/TransactionsTable';
import { AddTransactionForm } from '@/components/transactions/AddTransactionForm';
import { ExportButtons } from '@/components/transactions/ExportButtons';
import { RoleBasedRender } from '@/components/common/RoleBasedRender';
import { NotificationCenter } from '@/components/notifications/NotificationCenter';
import { useFinanceStore } from '@/store/financeStore';

export default function Home() {
  const { transactions, addNotification } = useFinanceStore();

  useEffect(() => {
    // Calculate spending metrics
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    const daysIntoMonth = currentDate.getDate();

    const thisMonthTransactions = transactions.filter((t) => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear && t.type === 'expense';
    });

    const weekAgoDate = new Date(currentDate);
    weekAgoDate.setDate(weekAgoDate.getDate() - 7);
    const thisWeekSpending = thisMonthTransactions
      .filter((t) => new Date(t.date) >= weekAgoDate)
      .reduce((sum, t) => sum + t.amount, 0);

    const totalSpending = thisMonthTransactions.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = transactions
      .filter((t) => {
        const tDate = new Date(t.date);
        return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear && t.type === 'income';
      })
      .reduce((sum, t) => sum + t.amount, 0);

    const avgMonthlyIncome = 50000; // Example salary
    const spendingPercentage = (totalSpending / avgMonthlyIncome) * 100;

    // Show spending alert if crossed 5000 this week
    if (thisWeekSpending > 5000 && thisWeekSpending < 5500) {
      addNotification({
        type: 'warning',
        message: `You crossed 5000 in spending this week (₹${thisWeekSpending.toFixed(0)})`,
      });
    }

    // Show spending percentage alert if over 65%
    if (spendingPercentage > 65 && spendingPercentage < 70) {
      const daysRemaining = 30 - daysIntoMonth;
      addNotification({
        type: 'alert',
        message: `Alert: You have already spent ${spendingPercentage.toFixed(0)}% of your salary in ${daysIntoMonth} days. At this rate, you may run out of money before month end.`,
      });
    }

    // Show highest spending category insight
    const categorySpending: { [key: string]: number } = {};
    thisMonthTransactions.forEach((t) => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

    const topCategory = Object.entries(categorySpending).sort(([, a], [, b]) => b - a)[0];
    if (topCategory && topCategory[1] > 5000) {
      addNotification({
        type: 'insight',
        message: `Highest spending category: ${topCategory[0]} (₹${topCategory[1].toFixed(0)})`,
      });
    }

    // Show income received notification
    const todayIncome = transactions.filter((t) => {
      const tDate = new Date(t.date);
      return tDate.toDateString() === currentDate.toDateString() && t.type === 'income';
    });

    if (todayIncome.length > 0) {
      const totalTodayIncome = todayIncome.reduce((sum, t) => sum + t.amount, 0);
      addNotification({
        type: 'success',
        message: `You received income today: ₹${totalTodayIncome.toFixed(0)}`,
      });
    }
  }, [transactions, addNotification]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <NotificationCenter />
      
      <main className="space-y-4 px-4 py-6 sm:space-y-6 sm:p-6">
        {/* Summary Cards */}
        <section className="animate-fade-in">
          <DashboardCards />
        </section>

        {/* Charts Section */}
        <section className="grid animate-slide-up gap-4 sm:gap-6 md:grid-cols-3">
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </section>

        {/* Category Breakdown Section - Interactive Drill-down */}
        <section className="animate-slide-up">
          <CategoryBreakdown />
        </section>

        {/* Transactions Section */}
        <section className="animate-slide-up space-y-4">
          <div className="animate-fade-in flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="animate-pop-in text-xl font-bold text-foreground sm:text-2xl">Transactions</h2>
            <div className="flex gap-2">
              <ExportButtons transactions={transactions} hasData={transactions.length > 0} />
              <RoleBasedRender role="admin" fallback={null}>
                <AddTransactionForm />
              </RoleBasedRender>
            </div>
          </div>

          <TransactionsToolbar />
          <TransactionsTable />
        </section>
      </main>
    </div>
  );
}
