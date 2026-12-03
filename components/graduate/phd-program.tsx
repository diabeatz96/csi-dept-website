import { phdProgram } from '@/data/programs';
import LinkRow from '@/components/program-page/link-row';
import Section from '@/components/program-page/section';

const { address, phone, fax, email } = phdProgram.contact;

export default function PhdProgram() {
  return (
    <Section id="phd-computer-science" eyebrow="Doctoral Degree" title="Ph.D. in Computer Science">
      <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-700">{phdProgram.description}</p>
      <LinkRow links={phdProgram.links} />

      <address className="text-center text-base not-italic leading-relaxed text-slate-600">
        {address.map((line, index) => (
          <span key={line} className={index === 0 ? 'block font-semibold text-slate-900' : 'block'}>
            {line}
          </span>
        ))}
        <span className="block">
          Phone: <a href={`tel:${phone.replace(/\D/g, '')}`} className="text-[#0369A1] underline underline-offset-2">{phone}</a>
        </span>
        <span className="block">Fax: {fax}</span>
        <span className="block">
          Email:{' '}
          <a href={`mailto:${email}`} className="text-[#0369A1] underline underline-offset-2">
            {email}
          </a>
        </span>
      </address>
    </Section>
  );
}
