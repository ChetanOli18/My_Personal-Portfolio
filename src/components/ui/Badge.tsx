import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent';
  className?: string;
}

/**
 * Minimalist pill badge for technologies, categories, and status labels.
 */
export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  const variantClasses =
    variant === 'accent'
      ? 'bg-[#3B82F6]/10 text-[#60A5FA] border-[#3B82F6]/25'
      : 'bg-slate-800/70 text-[#94A3B8] border-slate-700/60';

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${variantClasses} ${className}`}
    >
      {children}
    </span>
  );
}
