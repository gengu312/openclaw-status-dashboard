import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import type { TableModule } from '@/types';

type SortDirection = 'asc' | 'desc' | null;

interface SortState {
  key: string | null;
  direction: SortDirection;
}

export function DataTable({ module }: { module: TableModule }) {
  const { title, columns, data, height = 300 } = module;
  const [sort, setSort] = useState<SortState>({ key: null, direction: null });

  const handleSort = (key: string) => {
    setSort((prev) => {
      if (prev.key !== key) {
        return { key, direction: 'asc' };
      }
      if (prev.direction === 'asc') {
        return { key, direction: 'desc' };
      }
      return { key: null, direction: null };
    });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sort.key || !sort.direction) return 0;
    
    const aVal = a[sort.key];
    const bVal = b[sort.key];
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sort.direction === 'asc' ? aVal - bVal : bVal - aVal;
    }
    
    const aStr = String(aVal).toLowerCase();
    const bStr = String(bVal).toLowerCase();
    
    if (sort.direction === 'asc') {
      return aStr.localeCompare(bStr);
    }
    return bStr.localeCompare(aStr);
  });

  const getSortIcon = (key: string) => {
    if (sort.key !== key) return <ArrowUpDown className="h-3 w-3" />;
    if (sort.direction === 'asc') return <ArrowUp className="h-3 w-3" />;
    return <ArrowDown className="h-3 w-3" />;
  };

  const renderCell = (value: string | number, key: string) => {
    if (key === 'status') {
      const statusColors: Record<string, string> = {
        running: 'bg-emerald-500/10 text-emerald-500',
        stopped: 'bg-red-500/10 text-red-500',
        pending: 'bg-amber-500/10 text-amber-500',
      };
      const status = String(value).toLowerCase();
      return (
        <Badge variant="outline" className={statusColors[status] || ''}>
          {value}
        </Badge>
      );
    }
    return value;
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea style={{ height }}>
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead 
                    key={col.key}
                    style={{ width: col.width }}
                    className={col.sortable ? 'cursor-pointer hover:bg-muted/50' : ''}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    <div className="flex items-center gap-1">
                      {col.title}
                      {col.sortable && getSortIcon(col.key)}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length} className="text-center py-8 text-muted-foreground">
                    暂无数据
                  </TableCell>
                </TableRow>
              ) : (
                sortedData.map((row, rowIndex) => (
                  <TableRow key={rowIndex} className="hover:bg-muted/30">
                    {columns.map((col) => (
                      <TableCell key={col.key}>
                        {renderCell(row[col.key], col.key)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
