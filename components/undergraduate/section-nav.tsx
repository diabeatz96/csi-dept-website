import Link from 'next/link';

// Page contents, in page order. Ids match the section anchors.
const sections = [
  { id: 'aas-computer-technology', label: 'AAS in Computer Technology' },
  {
    id: 'bs-computer-science',
    label: 'BS in Computer Science',
    children: [
      { id: 'specializations', label: 'Specializations' },
      { id: 'honors', label: 'Graduate with Honors' },
      { id: 'career-milestones', label: 'Career Milestones' },
    ],
  },
  { id: 'bs-cs-math', label: 'BS in CS-Mathematics' },
  { id: 'bs-isi', label: 'BS in Information Systems & Informatics' },
  { id: 'minors', label: 'Minors' },
  { id: 'double-counting-policy', label: 'BS/MS Double-Counting' },
  { id: 'abet', label: 'ABET Accreditation' },
];

// One nav, two layouts: a wrapping row of chips on small screens,
// a sticky sidebar list (with BS CS sub-items) from lg up
export default function SectionNav() {
  return (
    <nav
      aria-label="On this page"
      className="lg:sticky lg:top-[calc(var(--nav-h,64px)+1.5rem)] lg:max-h-[calc(100vh-var(--nav-h,64px)-3rem)] lg:self-start lg:overflow-y-auto"
    >
      <p className="mb-3 hidden text-sm font-bold uppercase tracking-widest text-slate-500 lg:block">On this page</p>
      <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0.5 lg:border-l lg:border-slate-200">
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              href={`#${section.id}`}
              className="block rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#0369A1] hover:text-[#0369A1] lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:py-1.5 lg:pl-4 lg:text-[15px] lg:hover:border-[#0369A1]"
            >
              {section.label}
            </Link>
            {section.children && (
              <ul className="hidden lg:block">
                {section.children.map((child) => (
                  <li key={child.id}>
                    <Link
                      href={`#${child.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1 pl-8 text-sm text-slate-600 transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
