import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Keeps a jumped-to heading clear of the fixed navbar (--nav-h is set in navbar-edu.tsx)
export const scrollMargin = 'scroll-mt-[calc(var(--nav-h,64px)+1.5rem)]';

// Wraps a section's subsections so each sits under a full-width divider, like a top-level section
export const subsectionStack = 'mt-4 flex flex-col *:border-t *:border-slate-200 *:py-10 *:last:pb-0';

// Top-level section of the Undergraduate and Graduate pages: anchor id, eyebrow, h2 and optional intro.
// Headings are centered; content sits in a centered column with its text left-aligned.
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
        <span className="mb-2 block text-center text-sm font-bold uppercase tracking-widest text-[#0369A1]">
          {eyebrow}
        </span>
      )}
      <h2 id={`${id}-heading`} className="text-balance text-center text-[clamp(26px,3vw,32px)] font-bold leading-tight text-slate-900">
        {title}
      </h2>
      {intro && <p className="mx-auto mt-3 max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">{intro}</p>}
      <div className="mx-auto mt-6 flex w-full max-w-3xl flex-col gap-6">{children}</div>
    </section>
  );
}

// h3 block nested inside a section, with its own anchor: centered heading with an accent bar
export function Subsection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className={cn(scrollMargin, 'flex flex-col gap-4')}>
      <h3 className="mb-1 text-center text-2xl font-bold text-slate-900 after:mx-auto after:mt-2 after:block after:h-1 after:w-12 after:rounded-full after:bg-[#0369A1]">
        {title}
      </h3>
      {children}
    </div>
  );
}
