import { bsCsCareerMapHref, honorsPolicy } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import { Subsection } from '@/components/program-page/section';

export default function HonorsAndMilestones() {
  return (
    <>
      <Subsection id="honors" title="Graduate with Honors">
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">{honorsPolicy}</p>
      </Subsection>

      <Subsection id="career-milestones" title="Career Milestones">
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">
          See the{' '}
          <ExternalLink href={bsCsCareerMapHref} className="font-semibold text-[#0369A1] underline underline-offset-2">
            sample 4-year degree/career map
          </ExternalLink>{' '}
          for what to aim for each year, from coursework to internships.
        </p>
      </Subsection>
    </>
  );
}
