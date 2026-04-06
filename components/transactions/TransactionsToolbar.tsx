'use client';

import { useFinanceStore } from '@/store/financeStore';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export function TransactionsToolbar() {
  const { transactions, filters, setFilters, resetFilters } = useFinanceStore();

  // Get unique categories
  const categories = Array.from(new Set(transactions.map((t) => t.category))).sort();

  const hasActiveFilters =
    filters.search !== '' || filters.type !== 'all' || filters.category !== 'all';

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <label className="mb-2 block text-sm font-medium text-foreground">Search</label>
          <Input
            placeholder="Search by description or category..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="state-transition border-border bg-card focus:border-primary"
          />
        </div>

        <div className="w-full md:w-48">
          <label className="mb-2 block text-sm font-medium text-foreground">Type</label>
          <Select value={filters.type} onValueChange={(value) => setFilters({ type: value as any })}>
            <SelectTrigger className="state-transition border-border bg-card hover:border-primary focus:ring-primary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-full md:w-48">
          <label className="mb-2 block text-sm font-medium text-foreground">Category</label>
          <Select value={filters.category} onValueChange={(value) => setFilters({ category: value })}>
            <SelectTrigger className="state-transition border-border bg-card hover:border-primary focus:ring-primary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-full md:w-48">
          <label className="mb-2 block text-sm font-medium text-foreground">Sort By</label>
          <Select value={filters.sortBy} onValueChange={(value) => setFilters({ sortBy: value as any })}>
            <SelectTrigger className="state-transition border-border bg-card hover:border-primary focus:ring-primary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="amount">Amount</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-full md:w-auto">
          <label className="mb-2 block text-sm font-medium text-foreground">Order</label>
          <Select value={filters.sortOrder} onValueChange={(value) => setFilters({ sortOrder: value as any })}>
            <SelectTrigger className="state-transition border-border bg-card hover:border-primary focus:ring-primary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Newest First</SelectItem>
              <SelectItem value="asc">Oldest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={resetFilters}
            className="animate-wiggle press-feedback state-transition border-border text-foreground hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-300"
          >
            <X className="mr-2 h-4 w-4 animate-rotate" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}
