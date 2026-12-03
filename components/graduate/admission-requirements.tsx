import { msProgram } from '@/data/programs';
import { Subsection } from '@/components/program-page/section';

export default function AdmissionRequirements() {
  return (
    <Subsection id="admission-requirements" title="Admission Requirements">
      <ol className="max-w-3xl list-decimal space-y-2 pl-6 text-lg leading-relaxed text-slate-700 marker:font-bold marker:text-[#0369A1]">
        {msProgram.admissionRequirements.map((requirement) => (
          <li key={requirement.text}>
            {requirement.text}
            {requirement.details && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-base marker:text-slate-400">
                {requirement.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      {msProgram.admissionNotes.map((note) => (
        <p key={note} className="max-w-3xl text-pretty text-base leading-relaxed text-slate-700">
          {note}
        </p>
      ))}
    </Subsection>
  );
}
