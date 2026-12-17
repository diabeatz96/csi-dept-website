import { Fragment, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { allCourses } from '@/data/courses';
import type { SpecializationCourse } from '@/data/programs';
import { cn } from '@/lib/utils';
import ExternalLink from '@/components/resources/external-link';

// Catalog links come from data/courses, the same ones the Courses page uses.
// Courses not in data/courses (e.g. MTH 338) show as plain boxes, not links.
const catalogHrefs = new Map(allCourses.map((course) => [course.code, course.href]));

// Course as a small box: code above title. Several sit side by side in a row.
export function CourseBox({ course }: { course: SpecializationCourse }) {
  const href = catalogHrefs.get(course.code);
  const className =
    'block min-w-0 flex-1 rounded-[10px] border border-blue-100 bg-sky-50 px-2.5 py-2 transition-colors';
  const body = (
    <>
      <span className="block text-[11px] font-bold tracking-wide text-[#0369A1]">{course.code}</span>
      <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-slate-800">{course.title}</span>
    </>
  );
  if (!href) return <div className={className}>{body}</div>;
  return (
    <ExternalLink href={href} className={cn(className, 'hover:border-[#0369A1]')}>
      {body}
    </ExternalLink>
  );
}

// Courses in one row, separated by `joiner`: an arrow (take in order), "or", or "+"
export function CourseRowOf({ courses, joiner }: { courses: SpecializationCourse[]; joiner: 'then' | 'or' | 'and' }) {
  return (
    <div className="flex items-center gap-2">
      {courses.map((course, index) => (
        <Fragment key={course.code}>
          {index > 0 &&
            (joiner === 'then' ? (
              <>
                <ArrowRight aria-hidden="true" size={16} className="flex-none text-slate-400" />
                <span className="sr-only">then</span>
              </>
            ) : (
              <span className="w-4.5 flex-none text-center text-[11px] font-bold uppercase text-slate-600">
                {joiner === 'or' ? 'or' : <><span aria-hidden="true">+</span><span className="sr-only">and</span></>}
              </span>
            ))}
          <CourseBox course={course} />
        </Fragment>
      ))}
    </div>
  );
}

// Framed group of courses with a small label on its top edge.
// "choice" (dashed, gray label) for pick-one groups; "required" (solid, blue label) for take-all groups.
export function CourseGroup({
  label,
  variant = 'choice',
  children,
}: {
  label: string;
  variant?: 'choice' | 'required';
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative rounded-xl px-2.5 pb-2.5 pt-4',
        variant === 'choice' ? 'border border-dashed border-slate-300 bg-slate-50' : 'border border-blue-100 bg-white'
      )}
    >
      <span
        className={cn(
          'absolute -top-2.5 left-3 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white',
          variant === 'choice' ? 'bg-slate-600' : 'bg-[#0369A1]'
        )}
      >
        {label}
      </span>
      {children}
    </div>
  );
}

// Course as a compact list row: code badge, then title. For longer lists.
export function CourseListItem({ course }: { course: SpecializationCourse }) {
  const href = catalogHrefs.get(course.code);
  const className = 'flex items-center gap-2.5 rounded-lg px-2 py-1.5';
  const body = (
    <>
      <span className="w-[62px] flex-none rounded-md bg-sky-50 py-0.5 text-center text-[11.5px] font-bold text-[#0369A1]">
        {course.code}
      </span>
      <span className="text-[13px] font-semibold leading-snug text-slate-800">{course.title}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <ExternalLink href={href} className={cn(className, 'transition-colors hover:bg-slate-100')}>
          {body}
        </ExternalLink>
      ) : (
        <div className={className}>{body}</div>
      )}
    </li>
  );
}
