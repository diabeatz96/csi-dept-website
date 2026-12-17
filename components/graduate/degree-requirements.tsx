import Link from 'next/link';
import { BookOpen, ClipboardList, FileText } from 'lucide-react';
import { msProgram } from '@/data/programs';
import { CourseGroup, CourseRowOf } from '@/components/program-page/courses';
import Highlight from '@/components/program-page/highlight';
import { SectionHeading, introClass, scrollMargin, textLinkClass } from '@/components/program-page/section';
import TrackCard from '@/components/program-page/track-card';

const { summary, image, coreCourses, excludedCourses, thesisNote } = msProgram.degreeRequirements;

// "A, B, and C"
const listOf = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}` : items[0];

// Courses with no alternative are all required; each one with an alternative is a pick-one pair
const required = coreCourses.filter((course) => !course.alternative);
const choices = coreCourses.filter((course) => course.alternative);

const noteClass = 'flex gap-2.5 text-[13.5px] leading-normal text-slate-700';
const noteIcon = 'flex size-7 flex-none items-center justify-center rounded-lg bg-sky-50 text-[#0369A1]';

export default function DegreeRequirements() {
  return (
    <section id="degree-requirements" aria-labelledby="degree-requirements-heading" className={`${scrollMargin} flex flex-col gap-4`}>
      <SectionHeading id="degree-requirements" eyebrow="MS in Computer Science · Requirements" title="Degree Requirements" centered>
        <p className={introClass}>
          <Highlight text={summary} phrases={['10 courses (30 credits)', '3.0 (B) average']} />
        </p>
      </SectionHeading>

      <TrackCard
        eyebrow={`${coreCourses.length} courses`}
        title="Core courses required for all students"
        icon={ClipboardList}
        image={image}
        headerHeight="h-22"
      >
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-4.5 pt-1.5">
            <CourseGroup label={required.length > 1 ? 'Both required' : 'Required'} variant="required">
              <CourseRowOf courses={required} joiner="and" />
            </CourseGroup>
            {choices.map((course) => (
              <CourseGroup key={course.code} label="One of">
                <CourseRowOf courses={[course, course.alternative!]} joiner="or" />
              </CourseGroup>
            ))}
          </div>

          <div className="grid gap-2.5 border-t border-slate-200 pt-3.5 md:grid-cols-2">
            <div className={noteClass}>
              <span aria-hidden="true" className={noteIcon}>
                <BookOpen size={15} />
              </span>
              <p>
                <strong className="font-semibold text-slate-900">Six electives</strong> chosen from any of the
                courses listed in the graduate catalog except {listOf(excludedCourses)}. See the{' '}
                <Link href="/courses?filter=graduate" className={textLinkClass}>
                  complete list of graduate courses
                </Link>
                .
              </p>
            </div>
            <div className={noteClass}>
              <span aria-hidden="true" className={noteIcon}>
                <FileText size={15} />
              </span>
              <p>
                <strong className="font-semibold text-slate-900">Master&apos;s thesis:</strong> {thesisNote}
              </p>
            </div>
          </div>
        </div>
      </TrackCard>
    </section>
  );
}
