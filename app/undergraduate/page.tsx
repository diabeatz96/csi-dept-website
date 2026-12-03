import { undergraduatePrograms } from '@/data/programs';
import SectionNav, { type NavSection } from '@/components/program-page/section-nav';
import DoubleCounting from '@/components/program-page/double-counting';
import TransferCard from '@/components/undergraduate/transfer-card';
import ProgramSection from '@/components/undergraduate/program-section';
import Specializations from '@/components/undergraduate/specializations';
import HonorsAndMilestones from '@/components/undergraduate/honors-and-milestones';
import Minors from '@/components/undergraduate/minors';
import Abet from '@/components/undergraduate/abet';

const program = (id: string) => {
    const found = undergraduatePrograms.find((p) => p.id === id);
    if (!found) throw new Error(`Unknown program id: ${id}`);
    return found;
};

// Page contents, in page order. Ids match the section anchors.
const sections: NavSection[] = [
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

export default function UndergraduatePage() {
    return (
        // Top padding clears the one-row navbar; the root layout adds more when it wraps
        <div className="bg-white pb-16 pt-28">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                    <SectionNav sections={sections} />

                    <div>
                        <TransferCard />
                        <ProgramSection program={program('aas-computer-technology')} />
                        <ProgramSection program={program('bs-computer-science')}>
                            <Specializations />
                            <HonorsAndMilestones />
                        </ProgramSection>
                        <ProgramSection program={program('bs-cs-math')} />
                        <ProgramSection program={program('bs-isi')} />
                        <Minors />
                        <DoubleCounting />
                        <Abet />
                    </div>
                </div>
            </div>
        </div>
    );
}
