import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Keeps a jumped-to heading clear of the fixed navbar (--nav-h is set in navbar-edu.tsx)
export const scrollMargin = 'scroll-mt-[calc(var(--nav-h,64px)+1.5rem)]';

// The large light-gray card used for programs and policies
export const cardClass =
  'rounded-3xl border border-slate-200 bg-slate-50 shadow-[0_14px_34px_-20px_rgba(15,23,42,0.3)]';

// Small uppercase label above a heading
export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn('mb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]', className)}>{children}</p>
  );
}

// Eyebrow, h2 and optional intro for sections that aren't a single card (specializations, minors, ...).
// The h2's id is `${id}-heading`, so the section can point aria-labelledby at it.
export function SectionHeading({
  id,
  eyebrow,
  title,
  centered = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  centered?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn('min-w-0', centered && 'flex flex-col items-center text-center')}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={`${id}-heading`} className="text-2xl font-bold text-slate-900">
        {title}
      </h2>
      {children}
    </div>
  );
}

// Section text: intro paragraphs under a SectionHeading
export const introClass = 'mt-1.5 text-pretty text-[15px] leading-relaxed text-slate-600';

// Inline text link
export const textLinkClass = 'font-semibold text-[#0369A1] underline-offset-2 hover:underline';
