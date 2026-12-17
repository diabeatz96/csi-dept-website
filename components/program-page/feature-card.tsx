import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import ExternalLink from '@/components/resources/external-link';
import { cardClass, scrollMargin } from './section';

// Gray card with a centered header: pill, two-tone title, then one primary button.
// Used for the BS/MS double-counting policy and the MS admission requirements.
export default function FeatureCard({
  id,
  pill,
  title,
  accent,
  titleIcon: TitleIcon,
  action,
  children,
}: {
  id: string;
  pill: { icon: LucideIcon; label: string };
  title: string; // First part of the heading, in black
  accent: string; // Last part, in blue
  titleIcon?: LucideIcon; // Optional blue icon tile before the heading
  action: { icon: LucideIcon; label: string; href: string };
  children: ReactNode;
}) {
  const PillIcon = pill.icon;
  const ActionIcon = action.icon;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(scrollMargin, cardClass, 'flex flex-col gap-4.5 p-5 sm:p-7')}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="max-w-[640px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <PillIcon aria-hidden="true" size={14} />
            {pill.label}
          </span>
          <h2
            id={`${id}-heading`}
            className={cn(
              'mt-2.5 text-balance text-[26px] font-bold leading-tight text-slate-900',
              TitleIcon && 'flex items-center justify-center gap-2.5'
            )}
          >
            {TitleIcon && (
              <span
                aria-hidden="true"
                className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[#0369A1] text-white"
              >
                <TitleIcon size={18} />
              </span>
            )}
            <span>
              {title} <span className="text-[#0369A1]">{accent}</span>
            </span>
          </h2>
        </div>
        <ExternalLink
          href={action.href}
          className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[#0369A1] px-4.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
        >
          <ActionIcon aria-hidden="true" size={16} />
          {action.label}
        </ExternalLink>
      </div>
      {children}
    </section>
  );
}
