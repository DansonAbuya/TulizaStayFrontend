'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UniformDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  onClose?: () => void;
  showCloseButton?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
};

export function UniformDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  onClose,
  showCloseButton = true,
  size = 'md',
  className,
}: UniformDialogProps) {
  const handleOpenChange = (newOpen: boolean) => {
    onOpenChange(newOpen);
    if (!newOpen && onClose) {
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className={cn(sizeClasses[size], className)}>
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
              {description && <DialogDescription className="mt-2">{description}</DialogDescription>}
            </div>
            {showCloseButton && (
              <button
                onClick={() => handleOpenChange(false)}
                className="rounded-lg hover:bg-muted p-1 transition-colors flex-shrink-0 mt-0.5"
              >
                <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </button>
            )}
          </div>
        </DialogHeader>

        {children && <div className="py-4">{children}</div>}

        {footer && <DialogFooter className="mt-6 pt-4 border-t border-border">{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}

// Confirmation Dialog Component
interface ConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  isDangerous?: boolean;
}

export function ConfirmationDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  isLoading = false,
  isDangerous = false,
}: ConfirmationDialogProps) {
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleConfirm = async () => {
    setIsProcessing(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <UniformDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="sm"
    >
      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isProcessing}>
          {cancelText}
        </Button>
        <Button
          onClick={handleConfirm}
          loading={isProcessing || isLoading}
          variant={isDangerous ? 'destructive' : 'default'}
        >
          {confirmText}
        </Button>
      </div>
    </UniformDialog>
  );
}

// Alert Dialog Component
interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  action?: string;
  icon?: React.ReactNode;
  variant?: 'info' | 'warning' | 'error' | 'success';
}

const variantClasses = {
  info: 'bg-blue-50 text-blue-900',
  warning: 'bg-amber-50 text-amber-900',
  error: 'bg-red-50 text-red-900',
  success: 'bg-green-50 text-green-900',
};

export function AlertDialog({
  open,
  onOpenChange,
  title,
  description,
  action,
  icon,
  variant = 'info',
}: AlertDialogProps) {
  return (
    <UniformDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="sm"
    >
      <div className={cn('rounded-lg p-4 mb-4', variantClasses[variant])}>
        <div className="flex items-start gap-3">
          {icon && <div className="flex-shrink-0">{icon}</div>}
          <div className="text-sm">{description}</div>
        </div>
      </div>
      {action && (
        <Button onClick={() => onOpenChange(false)} variant="outline" className="w-full">
          {action}
        </Button>
      )}
    </UniformDialog>
  );
}
