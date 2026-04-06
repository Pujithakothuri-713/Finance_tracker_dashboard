'use client';

import { useFinanceStore } from '@/store/financeStore';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function BalanceTrendChart() {
  const { transactions } = useFinanceStore();

  // Calculate running balance by date
  const sortedTransactions = [...transactions].sort((a, b) => a.date.getTime() - b.date.getTime());

  const dailyData: Record<string, number> = {};
  let runningBalance = 0;

  sortedTransactions.forEach((t) => {
    const dateStr = t.date.toISOString().split('T')[0];
    const amount = t.type === 'income' ? t.amount : -t.amount;
    runningBalance += amount;
    dailyData[dateStr] = runningBalance;
  });

  const chartData = Object.entries(dailyData).map(([date, balance]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    balance: Math.round(balance * 100) / 100,
  }));

  return (
    <Card className="animate-slide-up card-enhanced-hover card-shadow-transition col-span-full border-border bg-card md:col-span-2">
      <div className="space-y-4 p-4 sm:p-6">
        <h2 className="card-transition text-base font-semibold text-foreground sm:text-lg">Balance Trend</h2>
        <div className="chart-entry">
          <ResponsiveContainer width="100%" height={200} className="sm:h-80">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="date"
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
            />
            <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: `1px solid var(--color-border)`,
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'var(--color-foreground)' }}
              formatter={(value) => `$${value.toFixed(2)}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="var(--color-primary)"
              dot={false}
              strokeWidth={2}
              name="Balance"
              isAnimationActive={true}
              animationDuration={800}
            />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}
