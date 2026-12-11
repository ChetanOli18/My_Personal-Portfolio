import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

/**
 * Surface card with subtle border and optional hover elevation.
 */
export function Card({
  children,
  className = '',
  interactive = false,
}: CardProps) {
  return (
    <div
      className={[
        'rounded-xl border border-slate-800/90 bg-[#111827] p-6',
        interactive
          ? 'transition-colors duration-200 hover:border-[#3B82F6]/40 hover:bg-[#131C2E]'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}
