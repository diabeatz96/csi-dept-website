import { ArrowUpRight } from 'lucide-react';
import type { ProgramLink } from '@/data/programs';
import { cn } from '@/lib/utils';
import ExternalLink from '@/components/resources/external-link';

// Centered, wrapping row of pill buttons for PDFs and catalog pages (all on other sites, so they open in a new tab)
export default function LinkRow({ links, className }: { links: ProgramLink[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap justify-center gap-2.5', className)}>
      {links.map((link) => (
        <li key={link.href}>
          <ExternalLink
            href={link.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-[15px] font-semibold text-slate-800 transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" size={16} className="text-[#0369A1]" />
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
