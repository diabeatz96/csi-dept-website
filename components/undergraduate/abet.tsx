import { abetAccreditation } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import LinkRow from '@/components/program-page/link-row';
import Section from '@/components/program-page/section';

const listClass =
  'list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-700 marker:font-bold marker:text-[#0369A1]';

export default function Abet() {
  return (
    <Section id="abet" eyebrow="Accreditation" title="ABET Accreditation">
      <div className="flex flex-col gap-3">
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">
          Our B.S. in Computer Science is accredited by the Computing Accreditation Commission of{' '}
          <ExternalLink href={abetAccreditation.href} className="font-semibold text-[#0369A1] underline underline-offset-2">
            ABET
          </ExternalLink>
          .
        </p>
        <address className="text-center text-base not-italic leading-relaxed text-slate-600">
          {abetAccreditation.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </div>

      <div className="flex max-w-3xl flex-col gap-8">
        <div id="objectives">
          <h3 className="mb-1 text-center text-xl font-bold text-slate-900">Program Educational Objectives</h3>
          <p className="mb-3 text-base text-slate-700">{abetAccreditation.objectivesIntro}</p>
          <ol className={listClass}>
            {abetAccreditation.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ol>
        </div>
        <div id="outcomes">
          <h3 className="mb-3 text-center text-xl font-bold text-slate-900">Student Outcomes</h3>
          <ol className={listClass}>
            {abetAccreditation.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ol>
        </div>
      </div>

      <LinkRow links={[abetAccreditation.enrollment]} />
    </Section>
  );
}
