'use client';

import { useFinanceStore } from '@/store/financeStore';
import { Card } from '@/components/ui/card';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(value);
}

export function DashboardCards() {
  const { transactions } = useFinanceStore();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(totalBalance),
      color: 'bg-primary/10 border-primary/30',
      textColor: 'text-primary',
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      color: 'bg-green-100 border-green-300 dark:bg-green-950 dark:border-green-700',
      textColor: 'text-green-700 dark:text-green-300',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      color: 'bg-red-100 border-red-300 dark:bg-red-950 dark:border-red-700',
      textColor: 'text-red-700 dark:text-red-300',
    },
  ];

  return (
    <div className="grid animate-stagger-container grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
      {cards.map((card, index) => (
        <Card key={card.title} className={`animate-card-entrance card-enhanced-hover card-shadow-transition border ${card.color} bg-card`} style={{ animationDelay: `${index * 0.15}s` }}>
          <div className="space-y-1 p-4 sm:space-y-2 sm:p-6">
            <p className="card-transition text-xs font-medium text-muted-foreground sm:text-sm">{card.title}</p>
            <p className={`animate-pop-in card-transition text-xl font-bold sm:text-2xl ${card.textColor}`}>{card.value}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
