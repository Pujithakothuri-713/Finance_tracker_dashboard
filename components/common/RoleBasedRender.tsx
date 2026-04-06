'use client';

import { useFinanceStore } from '@/store/financeStore';
import { UserRole } from '@/types';

interface RoleBasedRenderProps {
  role: UserRole;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RoleBasedRender({ role, children, fallback = null }: RoleBasedRenderProps) {
  const { selectedRole } = useFinanceStore();

  if (selectedRole === role) {
    return children;
  }

  return fallback;
}
