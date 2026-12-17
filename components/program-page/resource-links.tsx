import {
  Building2,
  CirclePlay,
  ClipboardList,
  FileText,
  Globe,
  ListChecks,
  Map as MapIcon,
  Send,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { ProgramLink } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';

// Picks an icon from the link's label, so data/ only needs labels and URLs
const iconRules: [RegExp, LucideIcon][] = [
  [/checklist/i, ListChecks],
  [/flowchart/i, Workflow],
  [/requirements/i, ClipboardList],
  [/map|plan/i, MapIcon],
  [/video/i, CirclePlay],
  [/tuition/i, Wallet],
  [/apply/i, Send],
  [/international/i, Globe],
  [/graduate center/i, Building2],
];
const iconFor = (label: string) => iconRules.find(([pattern]) => pattern.test(label))?.[1] ?? FileText;

export const resourceButtonClass =
  'flex items-center gap-2.5 rounded-[10px] border border-slate-200 bg-white px-3 py-2 text-[13.5px] font-semibold leading-snug text-slate-700 transition hover:border-sky-300 hover:text-[#0369A1] hover:shadow-[0_4px_12px_-6px_rgba(3,105,161,0.35)]';

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span aria-hidden="true" className="flex size-[30px] flex-none items-center justify-center rounded-lg bg-sky-50 text-[#0369A1]">
      <Icon size={16} />
    </span>
  );
}

// Labeled grid of buttons for a program's PDFs and catalog pages (all on other sites, so they open in a new tab)
export default function ResourceLinks({ heading, links }: { heading: string; links: ProgramLink[] }) {
  return (
    <div>
      <p className="mb-2 mt-1 text-[11.5px] font-bold uppercase tracking-widest text-slate-600">{heading}</p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2">
        {links.map((link) => (
          <li key={link.href} className="flex">
            <ExternalLink href={link.href} className={`${resourceButtonClass} w-full`}>
              <IconTile icon={iconFor(link.label)} />
              {link.label}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
