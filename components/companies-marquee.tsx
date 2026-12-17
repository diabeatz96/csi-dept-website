import Image from "next/image"
import { Marquee } from "@/components/ui/marquee"
import type { Company } from "@/data/home"

// One logo, scaled to fit a fixed box so wide wordmarks and square marks line up.
// `title` shows the company name on hover.
function CompanyLogo({ company }: { company: Company }) {
    return (
        <div title={company.name} className="relative h-12 w-32 shrink-0">
            <Image src={company.logo} alt="" fill sizes="128px" className="object-contain" />
        </div>
    )
}

// Two rows of company logos scrolling in opposite directions (homepage career outcomes).
// The list comes from `careerOutcomes.companies` in data/home/sections.ts.
export function CompaniesMarquee({ companies }: { companies: Company[] }) {
    const half = Math.ceil(companies.length / 2)
    const rows = [companies.slice(0, half), companies.slice(half)]

    return (
        <div className="relative w-full">
            {/* Screen readers get the names once, as a plain list. The marquee repeats every
                logo several times to loop smoothly, so it is hidden from them. */}
            <ul className="sr-only">
                {companies.map((company) => (
                    <li key={company.name}>{company.name}</li>
                ))}
            </ul>

            <div aria-hidden="true" className="flex flex-col gap-y-4 overflow-hidden">
                {rows.map((row, i) => (
                    <Marquee key={i} pauseOnHover reverse={i === 1} className="[--duration:35s] [--gap:2.5rem]">
                        {row.map((company) => (
                            <CompanyLogo key={company.name} company={company} />
                        ))}
                    </Marquee>
                ))}
            </div>

            {/* Fade the logos out at both edges, in the section's background color */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-slate-50" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l from-slate-50" />
        </div>
    )
}
