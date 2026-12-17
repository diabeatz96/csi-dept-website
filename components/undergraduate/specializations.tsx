import Link from 'next/link';
import { ChartColumn, Cpu, FileText, Gamepad2, ShieldCheck, type LucideIcon } from 'lucide-react';
import { specializationsFlyerUrl, undergradSpecializations } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import { CourseGroup, CourseRowOf } from '@/components/program-page/courses';
import { IconTile, resourceButtonClass } from '@/components/program-page/resource-links';
import { SectionHeading, introClass, scrollMargin, textLinkClass } from '@/components/program-page/section';
import TrackCard from '@/components/program-page/track-card';

const icons: Record<string, LucideIcon> = {
  'game-dev': Gamepad2,
  security: ShieldCheck,
  hpc: Cpu,
  'data-science': ChartColumn,
};

// BS in CS tracks: 2x2 cards, each showing the two required courses in order, then the choice
export default function Specializations() {
  return (
    <section id="specializations" aria-labelledby="specializations-heading" className={`${scrollMargin} flex flex-col gap-4`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 flex-[1_1_420px]">
          <SectionHeading id="specializations" eyebrow="BS in Computer Science · Tracks" title="Specializations">
            <p className={introClass}>
              You may choose to earn a specialization in one of the following areas. If one interests you, speak to
              your{' '}
              <Link href="/resources#advising" className={textLinkClass}>
                advisor
              </Link>{' '}
              so you can plan to take its courses.
            </p>
          </SectionHeading>
        </div>
        <ExternalLink href={specializationsFlyerUrl} className={`${resourceButtonClass} flex-none`}>
          <IconTile icon={FileText} />
          Specializations flyer (PDF)
        </ExternalLink>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {undergradSpecializations.map((spec, index) => (
          <TrackCard
            key={spec.id}
            eyebrow={`Track ${String(index + 1).padStart(2, '0')}`}
            title={spec.title}
            icon={icons[spec.id] ?? Cpu}
            image={spec.image}
          >
            <div className="flex flex-col gap-4 p-4">
              <CourseRowOf courses={spec.required} joiner="then" />
              <CourseGroup label="Then one of">
                <CourseRowOf courses={spec.oneOf} joiner="or" />
              </CourseGroup>
            </div>
          </TrackCard>
        ))}
      </div>
    </section>
  );
}
