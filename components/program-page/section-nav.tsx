'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

// One entry per section, in page order. Ids match the section anchors; children are subsections.
// `icon` is an element (e.g. <Laptop />), not a component: a server page can pass elements to this
// client component, but not functions.
export interface NavSection {
  id: string;
  label: string;
  icon: ReactNode;
  children?: { id: string; label: string }[];
}

// Highlights the section being read: the last one whose top has scrolled past 30% of the window
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(',');

  useEffect(() => {
    const sectionIds = key.split(',');
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [key]);

  return active;
}

// One nav, two layouts: a wrapping row of chips on small screens, a card with icons from lg up
export default function SectionNav({ sections }: { sections: NavSection[] }) {
  const active = useActiveSection(sections.flatMap((s) => [s.id, ...(s.children?.map((c) => c.id) ?? [])]));

  return (
    <nav
      aria-label="On this page"
      className="lg:rounded-[18px] lg:border lg:border-slate-200 lg:bg-white lg:px-3 lg:py-[18px] lg:shadow-[0_12px_32px_-18px_rgba(15,23,42,0.25)]"
    >
      <p className="mx-3 mb-2.5 hidden text-[11.5px] font-bold uppercase tracking-[0.12em] text-slate-500 lg:block">
        On this page
      </p>
      <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
        {sections.map((section) => {
          const isActive = active === section.id || !!section.children?.some((c) => c.id === active);
          return (
            <li key={section.id}>
              <Link
                href={`#${section.id}`}
                aria-current={active === section.id ? 'location' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#0369A1] hover:text-[#0369A1]',
                  'lg:min-h-11 lg:rounded-[10px] lg:border-0 lg:px-3 lg:py-1.5 lg:text-[14.5px] lg:hover:bg-slate-100',
                  isActive && 'border-[#0369A1] text-[#0369A1] lg:bg-sky-50 lg:shadow-[inset_3px_0_0_#0369A1]'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'hidden size-[30px] flex-none items-center justify-center rounded-lg bg-sky-50 text-[#0369A1] lg:flex [&_svg]:size-4',
                    isActive && 'bg-[#0369A1] text-white'
                  )}
                >
                  {section.icon}
                </span>
                {section.label}
              </Link>
              {section.children && (
                <ul className="hidden lg:block">
                  {section.children.map((child) => (
                    <li key={child.id}>
                      <Link
                        href={`#${child.id}`}
                        aria-current={active === child.id ? 'location' : undefined}
                        className={cn(
                          'flex min-h-9 items-center rounded-[10px] pl-[54px] pr-3 text-[13.5px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0369A1]',
                          active === child.id && 'font-semibold text-[#0369A1]'
                        )}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mx-3 mt-3 hidden border-t border-slate-200 pt-3 lg:block">
        <a href="#main-content" className="text-[13px] font-semibold text-slate-600 hover:text-[#0369A1]">
          <span aria-hidden="true">↑ </span>Back to top
        </a>
      </div>
    </nav>
  );
}
