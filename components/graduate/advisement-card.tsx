import { getFacultyById } from '@/data/people';
import { graduateAdvisorId, graduateCatalogHref } from '@/data/programs';
import { cn } from '@/lib/utils';
import LinkRow from '@/components/program-page/link-row';
import { scrollMargin } from '@/components/program-page/section';

const advisor = getFacultyById(graduateAdvisorId);

// Flat banner above the programs, like the Undergraduate page's transfer card
export default function AdvisementCard() {
  return (
    <div
      id="advisement"
      className={cn(
        scrollMargin,
        'mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5'
      )}
    >
      <p className="min-w-0 flex-[1_1_420px] text-pretty text-base leading-relaxed text-slate-700">
        <strong className="font-bold text-slate-900">Advisement:</strong> Please contact Prof. {advisor?.name}
        {advisor?.office && `, ${advisor.office}`}
        {advisor?.email && (
          <>
            {' '}
            at{' '}
            <a
              href={`mailto:${advisor.email}`}
              className="font-semibold text-[#0369A1] underline underline-offset-2"
            >
              {advisor.email}
            </a>
          </>
        )}
        .
      </p>
      <LinkRow links={[{ label: 'Graduate Catalog', href: graduateCatalogHref }]} className="flex-none" />
    </div>
  );
}
