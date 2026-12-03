import Link from 'next/link';
import { specializationsFlyerUrl, undergradSpecializations } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import CourseTile from '@/components/program-page/course-tile';
import { Subsection } from '@/components/program-page/section';

export default function Specializations() {
  return (
    <Subsection id="specializations" title="Specializations">
      <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">
        You may choose to earn a specialization in one of the following areas (
        <ExternalLink href={specializationsFlyerUrl} className="font-semibold text-[#0369A1] underline underline-offset-2">
          PDF flyer
        </ExternalLink>
        ). If one interests you, speak to your{' '}
        <Link href="/resources#advising" className="font-semibold text-[#0369A1] underline underline-offset-2">
          advisor
        </Link>{' '}
        so you can plan to take its courses.
      </p>

      <div className="flex flex-col gap-8">
        {undergradSpecializations.map((spec) => (
          <div key={spec.id}>
            <h4 className="text-center text-lg font-bold text-slate-900">{spec.title}</h4>
            {spec.subtitle && <p className="text-center text-sm text-slate-600">{spec.subtitle}</p>}
            {/* Required courses in the order they're taken, then the "one of" choice last */}
            <ol className="mt-3 flex max-w-3xl flex-col gap-2">
              {spec.required.map((course) => (
                <CourseTile key={course.code} course={course} />
              ))}
              <CourseTile course={spec.oneOf[0]} alternatives={spec.oneOf.slice(1)} />
            </ol>
          </div>
        ))}
      </div>
    </Subsection>
  );
}
