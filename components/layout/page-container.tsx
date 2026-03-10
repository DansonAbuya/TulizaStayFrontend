'use client';

import { cn } from '@/lib/utils';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn('h-full overflow-auto bg-background', className)}>
      <div className="px-4 py-6 md:px-6 md:py-8 max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="min-w-0 flex-1">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance">{title}</h1>
        {description && (
          <p className="text-sm md:text-base text-muted-foreground mt-2">{description}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

interface ResponsiveGridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  gap?: string;
  className?: string;
}

export function ResponsiveGrid({
  children,
  columns = { mobile: 1, tablet: 2, desktop: 3 },
  gap = 'gap-4',
  className,
}: ResponsiveGridProps) {
  const gridClass = {
    mobile: `grid-cols-${columns.mobile || 1}`,
    tablet: `md:grid-cols-${columns.tablet || 2}`,
    desktop: `lg:grid-cols-${columns.desktop || 3}`,
  };

  return (
    <div
      className={cn(
        'grid',
        `grid-cols-${columns.mobile || 1}`,
        `md:grid-cols-${columns.tablet || 2}`,
        `lg:grid-cols-${columns.desktop || 3}`,
        gap,
        className
      )}
    >
      {children}
    </div>
  );
}

interface SectionProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function Section({ children, title, description, action, className }: SectionProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {(title || description || action) && (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            {title && <h2 className="text-lg md:text-xl font-semibold text-foreground">{title}</h2>}
            {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
          </div>
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
