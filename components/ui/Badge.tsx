import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'violet' | 'blue' | 'green' | 'orange' | 'red' | 'outline';
}

export default function Badge({
  className,
  variant = 'default',
  children,
  ...props
}: BadgeProps) {
  const base =
    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors';

  const variants = {
    default:
      'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    violet:
      'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
    blue:
      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    green:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    orange:
      'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    red:
      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    outline:
      'border border-violet-400 text-violet-600 dark:border-violet-500 dark:text-violet-400',
  };

  return (
    <span className={cn(base, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
