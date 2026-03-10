'use client';

import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useMediaQuery } from '@/hooks/use-mobile';

interface ResponsiveTableProps {
  headers: string[];
  rows: React.ReactNode[][];
  onRowClick?: (rowIndex: number) => void;
  className?: string;
  mobileView?: 'card' | 'table';
}

export function ResponsiveTable({
  headers,
  rows,
  onRowClick,
  className,
  mobileView = 'card',
}: ResponsiveTableProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (isMobile && mobileView === 'card') {
    return (
      <div className={cn('space-y-3', className)}>
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn(
              'bg-card rounded-lg border border-border p-4 space-y-3',
              onRowClick && 'cursor-pointer hover:border-primary/50 transition-colors'
            )}
            onClick={() => onRowClick?.(rowIndex)}
          >
            {row.map((cell, cellIndex) => (
              <div key={cellIndex} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-border last:border-0 last:pb-0">
                <span className="text-xs font-semibold text-muted-foreground uppercase">{headers[cellIndex]}</span>
                <span className="text-sm text-foreground">{cell}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto border border-border rounded-lg', className)}>
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((header, index) => (
              <TableHead
                key={index}
                className="text-xs md:text-sm font-semibold text-muted-foreground"
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              className={cn(onRowClick && 'cursor-pointer hover:bg-muted/50 transition-colors')}
              onClick={() => onRowClick?.(rowIndex)}
            >
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex} className="text-xs md:text-sm py-2 md:py-4">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

interface MobileCardListProps<T> {
  items: T[];
  renderCard: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export function MobileCardList<T>({
  items,
  renderCard,
  className,
}: MobileCardListProps<T>) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (!isMobile) {
    return null;
  }

  return (
    <div className={cn('space-y-3 md:hidden', className)}>
      {items.map((item, index) => (
        <div key={index}>{renderCard(item, index)}</div>
      ))}
    </div>
  );
}
