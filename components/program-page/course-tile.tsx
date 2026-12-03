import { Fragment } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { allCourses } from '@/data/courses';
import type { SpecializationCourse } from '@/data/programs';
import { cn } from '@/lib/utils';
import ExternalLink from '@/components/resources/external-link';

// Catalog links come from data/courses, the same ones the Courses page uses
const catalogHrefs = new Map(allCourses.map((course) => [course.code, course.href]));

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]';

// One line: code badge, title, catalog arrow. Courses not in data/courses (e.g. MTH) aren't links.
function CourseEntry({ course, className }: { course: SpecializationCourse; className?: string }) {
  const href = catalogHrefs.get(course.code);
  const body = (
    <>
      {/* Fixed width so titles line up in a column, like the original site's tables */}
      <span className="w-21 shrink-0 rounded-md bg-[#0369A1]/10 py-0.5 text-center text-sm font-bold text-[#0369A1]">
        {course.code}
      </span>
      <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug text-slate-800">{course.title}</span>
      {href && (
        <ArrowUpRight
          aria-hidden="true"
          size={16}
          className="shrink-0 text-slate-400 transition-colors group-hover:text-[#0369A1]"
        />
      )}
    </>
  );

  const rowClass = cn('flex items-center gap-3', className);
  if (!href) return <div className={rowClass}>{body}</div>;
  return (
    <ExternalLink href={href} className={cn('group', rowClass, focusRing)}>
      {body}
    </ExternalLink>
  );
}

// One course as a compact row in a stacked list.
// With `alternatives`, all the choices share the row's card, split by "or".
export default function CourseTile({
  course,
  alternatives = [],
}: {
  course: SpecializationCourse;
  alternatives?: SpecializationCourse[];
}) {
  if (alternatives.length === 0) {
    return (
      <li>
        <CourseEntry
          course={course}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 transition-colors hover:border-[#0369A1]"
        />
      </li>
    );
  }

  const halfClass = 'rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-50';
  return (
    <li className="rounded-xl border border-slate-200 bg-white p-1">
      <CourseEntry course={course} className={halfClass} />
      {alternatives.map((alternative) => (
        <Fragment key={alternative.code}>
          <div
            className="flex items-center gap-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-500"
            aria-hidden="true"
          >
            <span className="h-px flex-1 border-t border-dashed border-slate-300" />
            or
            <span className="h-px flex-1 border-t border-dashed border-slate-300" />
          </div>
          <span className="sr-only">or</span>
          <CourseEntry course={alternative} className={halfClass} />
        </Fragment>
      ))}
    </li>
  );
}
