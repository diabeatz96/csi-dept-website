import Link from 'next/link';
import { graduateSpecializations, graduateSpecializationsIntro } from '@/data/programs';
import CourseTile from '@/components/program-page/course-tile';
import { scrollMargin, Subsection } from '@/components/program-page/section';

const paragraphClass = 'max-w-3xl text-pretty text-lg leading-relaxed text-slate-700';

export default function Specializations() {
  return (
    <Subsection id="specializations" title="Specializations">
      <p className={paragraphClass}>
        Please speak to your{' '}
        <Link href="#advisement" className="font-semibold text-[#0369A1] underline underline-offset-2">
          advisor
        </Link>{' '}
        if one of these specializations interests you so you can plan to take the corresponding courses!
      </p>
      <p className={paragraphClass}>{graduateSpecializationsIntro}</p>

      <div className="flex flex-col gap-8">
        {graduateSpecializations.map((spec) => (
          // Area ids are the anchors site search links to
          <div key={spec.id} id={spec.id} className={scrollMargin}>
            <h4 className="mb-3 text-center text-lg font-bold text-slate-900">{spec.title}</h4>
            <ul className="flex max-w-3xl flex-col gap-2">
              {spec.courses.map((course) => (
                <CourseTile key={course.code} course={course} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Subsection>
  );
}
