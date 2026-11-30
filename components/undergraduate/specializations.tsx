import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { allCourses } from '@/data/courses';
import { specializationsFlyerUrl, undergradSpecializations, type SpecializationCourse } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import { Subsection } from './section';

// Catalog links come from data/courses, the same ones the Courses page uses
const catalogHrefs = new Map(allCourses.map((course) => [course.code, course.href]));

// Links to the course's catalog page; courses not in data/courses (e.g. MTH) show as plain text
function Course({ course }: { course: SpecializationCourse }) {
  const href = catalogHrefs.get(course.code);
  const label = (
    <>
      <span className="font-bold text-[#0369A1]">{course.code}</span> {course.title}
    </>
  );
  if (!href) return label;

  // Keep the title's last word on the same line as the arrow so the arrow never wraps alone
  const words = course.title.split(' ');
  const lastWord = words.pop();
  return (
    <ExternalLink href={href} className="decoration-[#0369A1] underline-offset-2 hover:underline">
      <span className="font-bold text-[#0369A1]">{course.code}</span> {words.join(' ')}{' '}
      <span className="whitespace-nowrap">
        {lastWord}
        <ArrowUpRight aria-hidden="true" size={14} className="ml-1 inline align-[-1px] text-slate-400" />
      </span>
    </ExternalLink>
  );
}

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

      <ul className="grid gap-4 md:grid-cols-2">
        {undergradSpecializations.map((spec) => (
          <li key={spec.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h4 className="text-lg font-bold text-slate-900">{spec.title}</h4>
            {spec.subtitle && <p className="text-sm text-slate-600">{spec.subtitle}</p>}
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] leading-snug text-slate-800 marker:font-bold marker:text-slate-500">
              {spec.required.map((course) => (
                <li key={course.code}>
                  <Course course={course} />
                </li>
              ))}
              <li>
                <Course course={spec.oneOf[0]} />
                {spec.oneOf.slice(1).map((course) => (
                  <span key={course.code} className="block">
                    <span className="text-slate-500">or</span> <Course course={course} />
                  </span>
                ))}
              </li>
            </ol>
          </li>
        ))}
      </ul>
    </Subsection>
  );
}
