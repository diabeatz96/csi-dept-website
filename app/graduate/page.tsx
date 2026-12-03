import SectionNav, { type NavSection } from '@/components/program-page/section-nav';
import DoubleCounting from '@/components/program-page/double-counting';
import AdvisementCard from '@/components/graduate/advisement-card';
import MsProgram from '@/components/graduate/ms-program';
import PhdProgram from '@/components/graduate/phd-program';

// Page contents, in page order. Ids match the section anchors.
const sections: NavSection[] = [
    {
        id: 'ms-computer-science',
        label: 'MS in Computer Science',
        children: [
            { id: 'admission-requirements', label: 'Admission Requirements' },
            { id: 'degree-requirements', label: 'Degree Requirements' },
            { id: 'specializations', label: 'Specializations' },
        ],
    },
    { id: 'double-counting-policy', label: 'BS/MS Double-Counting' },
    { id: 'phd-computer-science', label: 'Ph.D. in Computer Science' },
];

export default function GraduatePage() {
    return (
        // Same layout as the Undergraduate page: top padding clears the one-row navbar
        <div className="bg-white pb-16 pt-28">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                    <SectionNav sections={sections} />

                    <div>
                        <AdvisementCard />
                        <MsProgram />
                        <DoubleCounting />
                        <PhdProgram />
                    </div>
                </div>
            </div>
        </div>
    );
}
