import type { ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { scrollMargin } from './section';

// Pastel advisor card in the sidebar, under the page nav. Children go below the email (e.g. a catalog button).
export default function AdvisementCard({
  title,
  name,
  office,
  email,
  children,
}: {
  title: string;
  name: string;
  office?: string;
  email: string;
  children?: ReactNode;
}) {
  return (
    <section
      id="advisement"
      aria-labelledby="advisement-heading"
      className={`${scrollMargin} flex flex-col gap-3 rounded-[18px] border border-blue-300/60 bg-linear-135 from-sky-200/45 to-indigo-200/35 p-4.5`}
    >
      <h2 id="advisement-heading" className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-sky-950">
        {title}
      </h2>
      <div>
        <p className="text-[15px] font-bold text-slate-900">{name}</p>
        {office && <p className="mt-0.5 text-[13px] text-slate-700">Office {office}</p>}
      </div>
      <a
        href={`mailto:${email}`}
        className="flex items-center gap-2 text-[13px] font-semibold text-[#0369A1] [overflow-wrap:anywhere] hover:underline"
      >
        <Mail aria-hidden="true" size={15} className="flex-none" />
        {email}
      </a>
      {children}
    </section>
  );
}
