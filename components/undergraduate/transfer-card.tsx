import { transferCredits } from '@/data/programs';
import LinkRow from '@/components/program-page/link-row';

// Flat banner above the programs: text on the left, form link on the right (stacks on small screens)
export default function TransferCard() {
  return (
    <div className="mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5">
      <p className="min-w-0 flex-[1_1_420px] text-pretty text-base leading-relaxed text-slate-700">
        <strong className="font-bold text-slate-900">Transfer students:</strong> {transferCredits.description}
      </p>
      <LinkRow links={[transferCredits.form]} className="flex-none" />
    </div>
  );
}
