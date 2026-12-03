import { ArrowUpRight } from 'lucide-react';
import { minorPrograms } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import Section from '@/components/program-page/section';

export default function Minors() {
  return (
    <Section id="minors" title="Minors">
      <ul className="grid gap-4 sm:grid-cols-2">
        {minorPrograms.map((minor) => (
          <li key={minor.id} className="flex">
            <ExternalLink
              href={minor.href}
              className="flex w-full flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 transition-all duration-300 hover:border-[#0369A1] hover:shadow-lg"
            >
              <h3 className="text-lg font-bold">{minor.title}</h3>
              {minor.note && <p className="text-base leading-snug text-slate-700">{minor.note}</p>}
              <span className="mt-auto flex items-center gap-1.5 pt-1 text-[15px] font-bold text-[#0369A1]">
                View requirements
                <ArrowUpRight aria-hidden="true" size={16} />
              </span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
