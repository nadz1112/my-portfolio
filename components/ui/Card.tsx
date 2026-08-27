import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'bordered';
  hover?: boolean;
}

export default function Card({
  className,
  variant = 'default',
  hover = false,
  children,
  ...props
}: CardProps) {
  const base = 'rounded-2xl overflow-hidden transition-all duration-300';

  const variants = {
    default:
      'bg-white dark:bg-gray-900 shadow-sm border border-gray-100 dark:border-gray-800',
    glass:
      'bg-white/10 dark:bg-gray-900/30 backdrop-blur-md border border-white/20 dark:border-gray-700/50 shadow-xl',
    bordered:
      'bg-transparent border-2 border-gray-200 dark:border-gray-700',
  };

  const hoverStyles = hover
    ? 'hover:shadow-xl hover:-translate-y-1 hover:border-violet-200 dark:hover:border-violet-800 cursor-pointer'
    : '';

  return (
    <div className={cn(base, variants[variant], hoverStyles, className)} {...props}>
      {children}
    </div>
  );
}
