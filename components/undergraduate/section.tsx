import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Keeps a jumped-to heading clear of the fixed navbar (--nav-h is set in navbar-edu.tsx)
const scrollMargin = 'scroll-mt-[calc(var(--nav-h,64px)+1.5rem)]';

// Top-level section of the Undergraduate page: anchor id, eyebrow, h2 and optional intro
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  className,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(scrollMargin, 'border-t border-slate-200 py-10 first:border-t-0 first:pt-0', className)}
    >
      {eyebrow && (
        <span className="mb-2 block text-sm font-bold uppercase tracking-widest text-[#0369A1]">{eyebrow}</span>
      )}
      <h2 id={`${id}-heading`} className="text-[clamp(26px,3vw,32px)] font-bold leading-tight text-slate-900">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">{intro}</p>}
      <div className="mt-6 flex flex-col gap-6">{children}</div>
    </section>
  );
}

// Smaller h3 block nested inside a section, with its own anchor
export function Subsection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className={cn(scrollMargin, 'flex flex-col gap-4')}>
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      {children}
    </div>
  );
}
