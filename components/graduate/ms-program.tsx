import Link from 'next/link';
import { msProgram } from '@/data/programs';
import LinkRow from '@/components/program-page/link-row';
import Section, { subsectionStack } from '@/components/program-page/section';
import AdmissionRequirements from './admission-requirements';
import DegreeRequirements from './degree-requirements';
import Specializations from './specializations';

const paragraphClass = 'max-w-3xl text-pretty text-lg leading-relaxed text-slate-700';

export default function MsProgram() {
  const [overview, ...rest] = msProgram.description;

  return (
    <Section id="ms-computer-science" eyebrow="Master's Degree" title="MS in Computer Science">
      <p className={paragraphClass}>
        {overview} (
        <Link href="#phd-computer-science" className="font-semibold text-[#0369A1] underline underline-offset-2">
          Ph.D.
        </Link>
        )
      </p>
      {rest.map((paragraph) => (
        <p key={paragraph} className={paragraphClass}>
          {paragraph}
        </p>
      ))}
      <LinkRow links={msProgram.links} />

      <div className={subsectionStack}>
        <AdmissionRequirements />
        <DegreeRequirements />
        <Specializations />
      </div>
    </Section>
  );
}
