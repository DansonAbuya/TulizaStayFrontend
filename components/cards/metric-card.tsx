'use client';

import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
    label: string;
  };
  backgroundColor?: string;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'p-3 md:p-4',
  md: 'p-4 md:p-6',
  lg: 'p-6 md:p-8',
};

const labelSizeClasses = {
  sm: 'text-xs md:text-sm',
  md: 'text-sm md:text-base',
  lg: 'text-base md:text-lg',
};

const valueSizeClasses = {
  sm: 'text-lg md:text-2xl',
  md: 'text-2xl md:text-3xl',
  lg: 'text-3xl md:text-4xl',
};

export function MetricCard({
  label,
  value,
  icon,
  trend,
  backgroundColor = 'bg-primary/10',
  onClick,
  className,
  size = 'md',
}: MetricCardProps) {
  return (
    <Card
      className={cn(
        'transition-all',
        sizeClasses[size],
        onClick && 'cursor-pointer hover:shadow-md hover:border-primary/50',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2 md:gap-3">
        <div className="flex-1 min-w-0">
          <p className={cn('text-muted-foreground mb-1 md:mb-2', labelSizeClasses[size])}>
            {label}
          </p>
          <p className={cn('font-bold text-foreground', valueSizeClasses[size])}>
            {value}
          </p>
          {trend && (
            <div className={cn('flex items-center gap-1 mt-2 md:mt-3', labelSizeClasses[size])}>
              {trend.isPositive ? (
                <TrendingUp className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-3 h-3 md:w-4 md:h-4 text-red-600" />
              )}
              <span
                className={cn(
                  'font-medium',
                  trend.isPositive ? 'text-green-600' : 'text-red-600'
                )}
              >
                {Math.abs(trend.value)}%
              </span>
              <span className="text-muted-foreground">{trend.label}</span>
            </div>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              'flex-shrink-0 rounded-lg flex items-center justify-center',
              backgroundColor,
              size === 'sm' ? 'p-2' : size === 'md' ? 'p-2 md:p-3' : 'p-3 md:p-4'
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

// Responsive Metrics Grid
interface MetricsGridProps {
  metrics: MetricCardProps[];
  columns?: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
  className?: string;
}

export function MetricsGrid({
  metrics,
  columns = { mobile: 1, tablet: 2, desktop: 4 },
  className,
}: MetricsGridProps) {
  return (
    <div
      className={cn(
        'grid gap-3 md:gap-4',
        `grid-cols-${columns.mobile}`,
        `md:grid-cols-${columns.tablet}`,
        `lg:grid-cols-${columns.desktop}`,
        className
      )}
    >
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
}
