import { ArrowUpRight, ChartColumn, Code2, Languages, ShieldCheck, type LucideIcon } from 'lucide-react';
import { minorPrograms } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import { SectionHeading, scrollMargin } from '@/components/program-page/section';

const icons: Record<string, LucideIcon> = {
  'cs-minor': Code2,
  'cyber-sec': ShieldCheck,
  'data-science': ChartColumn,
  'comp-ling': Languages,
};

// Each minor is one link button to its requirements in the CUNY catalog
export default function Minors() {
  return (
    <section id="minors" aria-labelledby="minors-heading" className={`${scrollMargin} flex flex-col gap-4`}>
      <SectionHeading id="minors" eyebrow="Add to any major" title="Minors" />
      <ul className="grid gap-3 md:grid-cols-2">
        {minorPrograms.map((minor) => {
          const Icon = icons[minor.id] ?? Code2;
          return (
            <li key={minor.id} className="flex">
              <ExternalLink
                href={minor.href}
                className="group flex w-full items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-4.5 py-4 text-slate-900 transition hover:border-[#0369A1] hover:shadow-md"
              >
                <span aria-hidden="true" className="flex size-11 flex-none items-center justify-center rounded-xl bg-[#0369A1] text-white">
                  <Icon size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold">{minor.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-600">{minor.note}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  className="flex-none text-slate-400 transition-colors group-hover:text-[#0369A1]"
                />
              </ExternalLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
