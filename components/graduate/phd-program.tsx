import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import { phdProgram } from '@/data/programs';
import ProgramCard from '@/components/program-page/program-card';

const { address, phone, fax, email } = phdProgram.contact;

// Same card as the MS program, plus a pastel Graduate Center contact panel
export default function PhdProgram() {
  return (
    <ProgramCard
      id="phd-computer-science"
      category="Doctoral Degree"
      title="Ph.D. in Computer Science"
      description={<p>{phdProgram.description}</p>}
      image={phdProgram.image}
      imageBadge={{ icon: Building2, label: 'CUNY Graduate Center' }}
      linksHeading="Program resources"
      links={phdProgram.links}
    >
      <div className="grid gap-3 rounded-[14px] border border-blue-300/60 bg-linear-135 from-sky-200/45 to-indigo-200/35 px-4 py-3.5 text-[13.5px] leading-normal text-slate-700 sm:grid-cols-2">
        <div className="flex gap-2.5">
          <MapPin aria-hidden="true" size={16} className="mt-0.5 flex-none text-[#0369A1]" />
          <address className="not-italic">
            {address.map((line, index) => (
              <span key={line} className={index === 0 ? 'block font-semibold text-slate-900' : 'block'}>
                {line}
              </span>
            ))}
          </address>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2.5">
            <Phone aria-hidden="true" size={16} className="flex-none text-[#0369A1]" />
            <a href={`tel:${phone.replace(/\D/g, '')}`} className="font-semibold text-[#0369A1] hover:underline">
              <span className="sr-only">Phone: </span>
              {phone}
            </a>
          </span>
          <span className="pl-[26px]">Fax: {fax}</span>
          <span className="flex items-center gap-2.5">
            <Mail aria-hidden="true" size={16} className="flex-none text-[#0369A1]" />
            <a href={`mailto:${email}`} className="font-semibold text-[#0369A1] hover:underline">
              <span className="sr-only">Email: </span>
              {email}
            </a>
          </span>
        </div>
      </div>
    </ProgramCard>
  );
}
