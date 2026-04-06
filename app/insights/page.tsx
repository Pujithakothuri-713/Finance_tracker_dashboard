'use client';

import { Header } from '@/components/layout/Header';
import { InsightsSection } from '@/components/insights/InsightsSection';
import { NotificationCenter } from '@/components/notifications/NotificationCenter';

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <NotificationCenter />
      
      <main className="space-y-6 px-4 py-6 sm:p-6">
        <section className="animate-fade-in">
          <div className="space-y-4">
            <h1 className="animate-pop-in text-3xl font-bold text-foreground">Financial Insights</h1>
            <p className="text-lg text-muted-foreground">Detailed analysis of your spending and income patterns</p>
          </div>
        </section>

        <section className="animate-slide-up">
          <InsightsSection />
        </section>
      </main>
    </div>
  );
}
