import Link from 'next/link';
import { BrainCircuit, CircleCheck, Cloud, ShieldCheck, type LucideIcon } from 'lucide-react';
import { graduateSpecializations, graduateSpecializationsIntro, msProgram } from '@/data/programs';
import { CourseListItem } from '@/components/program-page/courses';
import { SectionHeading, introClass, scrollMargin, textLinkClass } from '@/components/program-page/section';
import TrackCard from '@/components/program-page/track-card';

const icons: Record<string, LucideIcon> = {
  'ai-data': BrainCircuit,
  'cloud-se': Cloud,
  cyber: ShieldCheck,
};

export default function Specializations() {
  return (
    <section id="specializations" aria-labelledby="specializations-heading" className={`${scrollMargin} flex flex-col gap-4`}>
      <SectionHeading id="specializations" eyebrow="MS in Computer Science · Tracks" title="Specializations" centered>
        <p className={`${introClass} mb-2.5 max-w-[720px]`}>
          {graduateSpecializationsIntro} If one interests you, speak to your{' '}
          <Link href="#advisement" className={textLinkClass}>
            advisor
          </Link>{' '}
          so you can plan your courses.
        </p>
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-sky-50 px-3 py-1.5 text-[13px] font-semibold text-sky-950">
          <CircleCheck aria-hidden="true" size={14} className="flex-none" />
          {msProgram.degreeRequirements.specializationRule}
        </p>
      </SectionHeading>

      <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {graduateSpecializations.map((spec, index) => (
          // Area ids are the anchors site search links to
          <TrackCard
            key={spec.id}
            id={spec.id}
            eyebrow={`Area ${String(index + 1).padStart(2, '0')} · ${spec.courses.length} courses`}
            title={spec.title}
            icon={icons[spec.id] ?? BrainCircuit}
            image={spec.image}
          >
            <ul className="flex flex-col gap-0.5 px-2 pb-3 pt-2.5">
              {spec.courses.map((course) => (
                <CourseListItem key={course.code} course={course} />
              ))}
            </ul>
          </TrackCard>
        ))}
      </div>
    </section>
  );
}
