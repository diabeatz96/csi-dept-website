import { ArrowLeftRight, CircleCheck, ClipboardCheck, Send } from 'lucide-react';
import { msProgram } from '@/data/programs';
import FeatureCard from '@/components/program-page/feature-card';
import NumberedList from '@/components/program-page/numbered-list';

const [matriculatedNote, transferNote] = msProgram.admissionNotes;
const applyLink = msProgram.links.find((link) => /apply/i.test(link.label));

// Same card as the double-counting policy: centered header, then a numbered checklist
export default function AdmissionRequirements() {
  return (
    <FeatureCard
      id="admission-requirements"
      pill={{ icon: ClipboardCheck, label: 'MS in Computer Science' }}
      title="Admission"
      accent="Requirements"
      titleIcon={CircleCheck}
      action={{ icon: Send, label: 'Apply to MS online', href: applyLink?.href ?? msProgram.links[0].href }}
    >
      <p className="text-pretty text-center text-[15px] leading-relaxed text-slate-700">{matriculatedNote}</p>
      {/* Items are left-aligned; the list is a centered block the width of the note below */}
      <NumberedList
        className="mx-auto w-full max-w-[560px]"
        items={msProgram.admissionRequirements.map((requirement) => ({
          key: requirement.text,
          content: (
            <>
              {requirement.text}
              {requirement.details && (
                <ul className="mb-0.5 mt-2 flex flex-col gap-1.5">
                  {requirement.details.map((detail) => (
                    <li
                      key={detail}
                      className="rounded-lg border border-blue-100 bg-sky-50 px-3 py-1.5 text-[13px] font-medium text-sky-950"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ),
        }))}
      />

      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-center text-[13.5px] leading-normal text-slate-700">
        <ArrowLeftRight aria-hidden="true" size={18} className="text-orange-700" />
        <p>
          <strong className="font-semibold text-slate-900">Transferring from a related major?</strong> {transferNote}
        </p>
      </div>
    </FeatureCard>
  );
}
