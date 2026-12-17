import { ArrowUpRight, CircleCheck, ShieldCheck, Target } from 'lucide-react';
import { abetAccreditation } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import NumberedList, { ListHeading } from '@/components/program-page/numbered-list';
import { scrollMargin, textLinkClass } from '@/components/program-page/section';

// Pastel header card (accreditation, ABET contact, enrollment data), then objectives and outcomes
export default function Abet() {
  return (
    <section id="abet" aria-labelledby="abet-heading" className={`${scrollMargin} flex flex-col gap-4`}>
      <div className="flex flex-col items-center gap-3.5 rounded-[20px] border border-blue-300/60 bg-linear-135 from-sky-200/55 to-indigo-200/45 px-5 py-6 text-center sm:px-7">
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-xl bg-[#0369A1] text-white">
          <ShieldCheck size={24} />
        </span>
        <div>
          <h2 id="abet-heading" className="mb-1.5 text-2xl font-bold text-sky-950">
            ABET Accredited Program
          </h2>
          <p className="text-[15px] text-slate-700">
            Our B.S. in Computer Science is accredited by the Computing Accreditation Commission of{' '}
            <ExternalLink href={abetAccreditation.href} className={textLinkClass}>
              ABET
            </ExternalLink>
            .
          </p>
        </div>
        <div className="flex flex-col items-center gap-3.5 text-sm leading-normal text-slate-700">
          <div>
            <h3 className="mb-1 font-bold text-slate-900">ABET contact</h3>
            <address className="not-italic">
              {abetAccreditation.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div>
            <h3 className="mb-1 font-bold text-slate-900">Enrollment data</h3>
            <ExternalLink
              href={abetAccreditation.enrollment.href}
              className={`${textLinkClass} inline-flex items-center gap-1`}
            >
              {abetAccreditation.enrollment.label}
              <ArrowUpRight aria-hidden="true" size={14} />
            </ExternalLink>
          </div>
        </div>
      </div>

      <div className="grid gap-7 rounded-[20px] border border-slate-200 bg-white p-5 sm:p-6 xl:grid-cols-2">
        <div id="objectives" className={scrollMargin}>
          <ListHeading icon={<Target />} className="mb-2.5">
            Program Educational Objectives
          </ListHeading>
          <p className="mb-2.5 text-sm font-medium text-slate-700">{abetAccreditation.objectivesIntro}</p>
          <NumberedList
            tone="gray"
            items={abetAccreditation.objectives.map((objective) => ({ key: objective, content: objective }))}
          />
        </div>
        <div id="outcomes" className={scrollMargin}>
          <ListHeading icon={<CircleCheck />} className="mb-2.5">
            Student Outcomes
          </ListHeading>
          <NumberedList
            tone="gray"
            items={abetAccreditation.outcomes.map((outcome) => ({ key: outcome, content: outcome }))}
          />
        </div>
      </div>
    </section>
  );
}
