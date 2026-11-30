import { undergraduatePrograms } from '@/data/programs';
import SectionNav from '@/components/undergraduate/section-nav';
import TransferCard from '@/components/undergraduate/transfer-card';
import ProgramSection from '@/components/undergraduate/program-section';
import Specializations from '@/components/undergraduate/specializations';
import HonorsAndMilestones from '@/components/undergraduate/honors-and-milestones';
import Minors from '@/components/undergraduate/minors';
import DoubleCounting from '@/components/undergraduate/double-counting';
import Abet from '@/components/undergraduate/abet';

const program = (id: string) => {
    const found = undergraduatePrograms.find((p) => p.id === id);
    if (!found) throw new Error(`Unknown program id: ${id}`);
    return found;
};

export default function UndergraduatePage() {
    return (
        // Top padding clears the one-row navbar; the root layout adds more when it wraps
        <div className="bg-white pb-16 pt-28">
            <div className="mx-auto max-w-7xl px-6">
                <header className="mb-10 max-w-3xl">
                    
                    <h1 className="mb-4 text-[clamp(36px,5vw,48px)] font-bold leading-[1.1] text-slate-900">
                        Undergraduate Programs
                    </h1>
                </header>

                <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                    <SectionNav />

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
