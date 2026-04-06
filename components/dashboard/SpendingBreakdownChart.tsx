'use client';

import { useFinanceStore } from '@/store/financeStore';
import { Card } from '@/components/ui/card';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = [
  'var(--color-chart-1)',
  'var(--color-chart-2)',
  'var(--color-chart-3)',
  'var(--color-chart-4)',
  'var(--color-chart-5)',
];

export function SpendingBreakdownChart() {
  const { transactions } = useFinanceStore();

  // Calculate spending by category
  const categorySpending: Record<string, number> = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

  const chartData = Object.entries(categorySpending)
    .map(([name, value]) => ({
      name,
      value: Math.round(value * 100) / 100,
    }))
    .sort((a, b) => b.value - a.value);

  if (chartData.length === 0) {
    return (
      <Card className="card-transition border-border bg-card">
        <div className="flex items-center justify-center p-6">
          <p className="text-muted-foreground">No expense data available</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="animate-slide-up card-enhanced-hover card-shadow-transition border-border bg-card md:col-span-1">
      <div className="space-y-4 p-4 sm:p-6">
        <h2 className="card-transition text-base font-semibold text-foreground sm:text-lg">Spending by Category</h2>
        <div className="chart-entry">
          <ResponsiveContainer width="100%" height={200} className="sm:h-80">
            <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={false}
              outerRadius={50}
              fill="#8884d8"
              dataKey="value"
              isAnimationActive={true}
              animationDuration={800}
            >
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  style={{ filter: 'brightness(1)' }}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: `1px solid var(--color-border)`,
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'var(--color-foreground)' }}
              formatter={(value) => `$${value.toFixed(2)}`}
            />
          </PieChart>
        </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          {chartData.map((item, index) => (
            <div key={item.name} className="animate-fade-in flex items-center justify-between text-sm" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-muted-foreground">{item.name}</span>
              </div>
              <span className="font-medium text-foreground">${item.value.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
