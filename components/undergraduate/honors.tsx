import { Award } from 'lucide-react';
import { honorsHighlights, honorsPolicy } from '@/data/programs';
import Highlight from '@/components/program-page/highlight';
import { scrollMargin } from '@/components/program-page/section';

// Compact teal banner near the bottom of the page
export default function Honors() {
  return (
    <section
      id="honors"
      aria-labelledby="honors-heading"
      className={`${scrollMargin} flex gap-4 rounded-[18px] border border-teal-100 bg-linear-to-r from-teal-50 to-sky-50 px-5 py-5 sm:px-6`}
    >
      <span aria-hidden="true" className="flex size-11 flex-none items-center justify-center rounded-xl bg-teal-700 text-white">
        <Award size={22} />
      </span>
      <div className="min-w-0">
        <h2 id="honors-heading" className="mb-1.5 text-[22px] font-bold text-teal-900">
          Graduate with Honors
        </h2>
        <p className="text-pretty text-[15px] leading-relaxed text-slate-800">
          <Highlight text={honorsPolicy} phrases={honorsHighlights} className="text-teal-900" />
        </p>
      </div>
    </section>
  );
}
