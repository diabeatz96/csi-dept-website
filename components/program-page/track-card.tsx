import Image from 'next/image';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { scrollMargin } from './section';

// White card with a short photo header (darkened so the white title stays readable).
// Used for specializations and the graduate core courses.
export default function TrackCard({
  id,
  eyebrow,
  title,
  icon: Icon,
  image,
  headerHeight = 'h-26',
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  icon: LucideIcon;
  image: string;
  headerHeight?: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className={cn(id && scrollMargin, 'flex flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white')}
    >
      <div className={cn('relative flex-none bg-slate-800', headerHeight)}>
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-slate-900/90 to-slate-900/30" />
        <div className="absolute inset-x-4 bottom-3.5 flex items-center gap-3 text-white">
          <span aria-hidden="true" className="flex size-[38px] flex-none items-center justify-center rounded-[10px] bg-white/15">
            <Icon size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-widest text-sky-200">{eyebrow}</p>
            <h3 className="text-[17px] font-bold leading-tight">{title}</h3>
          </div>
        </div>
      </div>
      {children}
    </article>
  );
}
