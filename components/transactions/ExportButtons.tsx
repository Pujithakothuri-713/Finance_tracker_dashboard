'use client';

import { Transaction } from '@/types';
import { Button } from '@/components/ui/button';
import { exportToCSV, exportToJSON } from '@/utils/exportData';
import { Download, FileJson, FileText } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ExportButtonsProps {
  transactions: Transaction[];
  hasData: boolean;
}

export function ExportButtons({ transactions, hasData }: ExportButtonsProps) {
  const handleExportCSV = () => {
    exportToCSV(transactions, `transactions-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportJSON = () => {
    exportToJSON(transactions, `transactions-${new Date().toISOString().split('T')[0]}.json`);
  };

  if (!hasData) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="press-feedback btn-glow-transition gap-2 border-border text-foreground hover:bg-blue-50 dark:hover:bg-blue-950"
        >
          <Download className="h-4 w-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={handleExportCSV} className="cursor-pointer flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span>Export as CSV</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportJSON} className="cursor-pointer flex items-center gap-2">
          <FileJson className="h-4 w-4" />
          <span>Export as JSON</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
