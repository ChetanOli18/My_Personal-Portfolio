import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
}

/**
 * Standardized section header with monospace eyebrow, bold title,
 * and optional supporting description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? '' : 'max-w-2xl'}>
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B82F6]">
          {eyebrow}
        </p>
        <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
