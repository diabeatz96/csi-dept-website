import Image from 'next/image';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { ProgramLink } from '@/data/programs';
import { cn } from '@/lib/utils';
import ResourceLinks from './resource-links';
import { cardClass, scrollMargin } from './section';

// One degree program as a card: a small photo on one side; category pill, title, description and
// resource links on the other. Cards alternate `imageSide` down the page.
export default function ProgramCard({
  id,
  category,
  title,
  subtitle,
  description,
  image,
  imagePosition,
  imageSide = 'left',
  imageBadge,
  linksHeading = 'Program resources & checklists',
  links,
  children,
}: {
  id: string;
  category: string;
  title: string;
  subtitle?: ReactNode;
  description: ReactNode;
  image: string;
  imagePosition?: string; // CSS object-position, e.g. '37% 20%'
  imageSide?: 'left' | 'right';
  imageBadge?: { icon: LucideIcon; label: string };
  linksHeading?: string;
  links: ProgramLink[];
  children?: ReactNode;
}) {
  const BadgeIcon = imageBadge?.icon;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        scrollMargin,
        cardClass,
        'flex flex-col gap-7 p-5 sm:p-6 md:flex-row',
        imageSide === 'right' && 'md:flex-row-reverse'
      )}
    >
      {/* Photo is decorative (empty alt); full-width strip on small screens, a 220px column from md up */}
      <div className="relative h-44 w-full flex-none overflow-hidden rounded-2xl bg-sky-100 md:h-auto md:min-h-[220px] md:w-[220px]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 768px) 220px, 100vw"
          className="object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
        {imageBadge && BadgeIcon && (
          <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 text-xs font-bold text-blue-800">
            <BadgeIcon aria-hidden="true" size={14} />
            {imageBadge.label}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3.5">
        <span className="w-fit rounded-full bg-blue-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0369A1]">
          {category}
        </span>
        <div>
          <h2 id={`${id}-heading`} className="text-balance text-[26px] font-bold leading-tight tracking-tight text-slate-900">
            {title}
          </h2>
          {subtitle && <p className="mt-1.5 text-[13.5px] text-slate-600">{subtitle}</p>}
        </div>
        <div className="border-l-[3px] border-blue-200 pl-3.5 text-pretty text-[15px] leading-relaxed text-slate-600">
          {description}
        </div>
        <ResourceLinks heading={linksHeading} links={links} />
        {children}
      </div>
    </section>
  );
}
