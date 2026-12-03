import Link from 'next/link';
import { msProgram } from '@/data/programs';
import CourseTile from '@/components/program-page/course-tile';
import { Subsection } from '@/components/program-page/section';

const { summary, coreCourses, excludedCourses, thesisNote } = msProgram.degreeRequirements;

// "A, B, and C"
const listOf = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}` : items[0];

export default function DegreeRequirements() {
  return (
    <Subsection id="degree-requirements" title="Degree Requirements">
      <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">{summary}</p>

      <div>
        <h4 className="mb-3 text-center text-lg font-bold text-slate-900">Core courses required for all students</h4>
        <ul className="flex max-w-3xl flex-col gap-2">
          {coreCourses.map((course) => (
            <CourseTile
              key={course.code}
              course={course}
              alternatives={course.alternative && [course.alternative]}
            />
          ))}
        </ul>
      </div>

      <p className="max-w-3xl text-pretty text-base leading-relaxed text-slate-700">
        The remaining six courses will be chosen from any of courses listed in the graduate catalog except{' '}
        {listOf(excludedCourses)}. See the{' '}
        <Link href="/courses?filter=graduate" className="font-semibold text-[#0369A1] underline underline-offset-2">
          complete list of graduate courses
        </Link>
        .
      </p>
      <p className="max-w-3xl text-pretty text-base leading-relaxed text-slate-700">{thesisNote}</p>
    </Subsection>
  );
}
