import type { ReactNode } from 'react';
import SectionNav, { type NavSection } from './section-nav';

// Shared layout of the Undergraduate and Graduate pages: title, sticky sidebar (nav plus
// optional extra cards) and the main column of sections
export default function ProgramPage({
  title,
  sections,
  aside,
  children,
}: {
  title: string;
  sections: NavSection[];
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    // Top padding clears the one-row navbar; the root layout adds more when it wraps
    <div className="bg-white pb-18 pt-28">
      <div className="mx-auto max-w-[1240px] px-6">
        <header className="mb-7">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{title}</h1>
        </header>

        <div className="grid gap-10 lg:grid-cols-[16.5rem_minmax(0,1fr)]">
          {/* Sticky from lg up; scrolls on its own if it's taller than the window */}
          <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-[calc(var(--nav-h,64px)+1.5rem)] lg:-m-2 lg:max-h-[calc(100vh-var(--nav-h,64px)-2rem)] lg:self-start lg:overflow-y-auto lg:p-2 lg:pb-6">
            <SectionNav sections={sections} />
            {aside}
          </aside>

          <div className="flex min-w-0 flex-col gap-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
