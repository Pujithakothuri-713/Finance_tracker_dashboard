'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useFinanceStore } from '@/store/financeStore';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { UserRole } from '@/types';
import { Bell } from 'lucide-react';

export function Header() {
  const { selectedRole, setSelectedRole, addNotification } = useFinanceStore();
  const pathname = usePathname();

  const showTestNotification = () => {
    const types = ['alert', 'success', 'warning', 'insight'];
    const messages = [
      'You crossed ₹5000 spending this week',
      'You received income today: ₹25,000',
      'Alert: You have spent 65% of your salary in 12 days',
      'Highest spending category: Food Delivery (₹8,500)',
    ];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    addNotification({
      type: randomType as any,
      message: randomMessage,
    });
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="border-b border-border bg-card shadow-sm">
      {/* Top row - Logo and title */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <div className="animate-pulse-custom flex h-9 w-9 items-center justify-center rounded-lg bg-primary sm:h-10 sm:w-10">
            <span className="text-base font-bold text-primary-foreground sm:text-lg">💰</span>
          </div>
          <div className="animate-fade-in">
            <h1 className="text-lg font-semibold text-foreground sm:text-xl">Pujitha's Finance Tracker</h1>
            <p className="hidden text-xs text-muted-foreground sm:block">Manage your finances effortlessly</p>
          </div>
        </Link>

        {/* Right section - Theme toggle for mobile, full menu for desktop */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden gap-1 sm:flex">
            <Link href="/">
              <Button variant={isActive('/') ? 'default' : 'ghost'} size="sm" className="btn-glow-transition">
                Dashboard
              </Button>
            </Link>
            <Link href="/insights">
              <Button variant={isActive('/insights') ? 'default' : 'ghost'} size="sm" className="btn-glow-transition">
                Insights
              </Button>
            </Link>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={showTestNotification}
            className="btn-glow-transition"
            title="Test notification"
          >
            <Bell className="h-4 w-4" />
          </Button>
          <ThemeToggle />
          <div className="hidden h-8 border-l border-border sm:block"></div>
          <div className="hidden flex-col items-end sm:flex">
            <p className="text-sm font-medium text-foreground">Pujitha Kothuri</p>
            <p className="text-xs text-muted-foreground">pujithakothuri713@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Bottom row - Mobile controls */}
      <div className="border-t border-border px-4 py-3 sm:hidden">
        <div className="space-y-3">
          <div className="flex gap-1">
            <Link href="/" className="flex-1">
              <Button variant={isActive('/') ? 'default' : 'ghost'} size="sm" className="w-full btn-glow-transition">
                Dashboard
              </Button>
            </Link>
            <Link href="/insights" className="flex-1">
              <Button variant={isActive('/insights') ? 'default' : 'ghost'} size="sm" className="w-full btn-glow-transition">
                Insights
              </Button>
            </Link>
          </div>
          <div className="text-xs text-muted-foreground">Pujitha Kothuri • pujithakothuri713@gmail.com</div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Role:</span>
            <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
              <SelectTrigger className="flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Desktop settings selector */}
      <div className="hidden items-center gap-4 border-t border-border px-6 py-3 sm:flex">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">Role:</span>
          <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  );
}
