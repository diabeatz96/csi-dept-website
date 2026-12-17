import { FlaskConical, GraduationCap, Repeat2 } from 'lucide-react';
import ProgramPage from '@/components/program-page/program-page';
import type { NavSection } from '@/components/program-page/section-nav';
import DoubleCounting from '@/components/program-page/double-counting';
import AdvisementCard from '@/components/graduate/advisement-card';
import MsProgram from '@/components/graduate/ms-program';
import AdmissionRequirements from '@/components/graduate/admission-requirements';
import DegreeRequirements from '@/components/graduate/degree-requirements';
import Specializations from '@/components/graduate/specializations';
import PhdProgram from '@/components/graduate/phd-program';

// Page contents, in page order. Ids match the section anchors.
const sections: NavSection[] = [
    {
        id: 'ms-computer-science',
        label: 'MS in Computer Science',
        icon: <GraduationCap />,
        children: [
            { id: 'admission-requirements', label: 'Admission Requirements' },
            { id: 'degree-requirements', label: 'Degree Requirements' },
            { id: 'specializations', label: 'Specializations' },
        ],
    },
    { id: 'double-counting-policy', label: 'BS/MS Double-Counting', icon: <Repeat2 /> },
    { id: 'phd-computer-science', label: 'Ph.D. in Computer Science', icon: <FlaskConical /> },
];

export default function GraduatePage() {
    return (
        <ProgramPage title="Graduate Programs" sections={sections} aside={<AdvisementCard />}>
            <MsProgram />
            <AdmissionRequirements />
            <DegreeRequirements />
            <Specializations />
            <DoubleCounting />
            <PhdProgram />
        </ProgramPage>
    );
}
