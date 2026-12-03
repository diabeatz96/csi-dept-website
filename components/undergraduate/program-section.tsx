import type { ReactNode } from 'react';
import { abetAccreditation, type UndergraduateProgram } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import LinkRow from '@/components/program-page/link-row';
import Section, { subsectionStack } from '@/components/program-page/section';

// One degree program: heading, description and its PDFs/catalog links.
// `children` holds nested subsections (BS CS uses it for specializations, honors and milestones).
export default function ProgramSection({
  program,
  children,
}: {
  program: UndergraduateProgram;
  children?: ReactNode;
}) {
  return (
    <Section id={program.id} eyebrow={program.category} title={program.title}>
      {program.isAbetAccredited && (
        <p className="-mt-3 text-center text-base font-semibold text-slate-700">
          Accredited by the Computing Accreditation Commission of{' '}
          <ExternalLink href={abetAccreditation.href} className="text-[#0369A1] underline underline-offset-2">
            ABET
          </ExternalLink>
        </p>
      )}
      <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">{program.description}</p>
      <LinkRow links={program.links} />

      {children && <div className={subsectionStack}>{children}</div>}
    </Section>
  );
}
