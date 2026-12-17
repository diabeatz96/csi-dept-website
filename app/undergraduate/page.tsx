import { Award, Database, GraduationCap, Layers, Laptop, Repeat2, ShieldCheck, Sigma } from 'lucide-react';
import { abetAccreditation, undergraduatePrograms } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import ProgramPage from '@/components/program-page/program-page';
import type { NavSection } from '@/components/program-page/section-nav';
import ProgramCard from '@/components/program-page/program-card';
import DoubleCounting from '@/components/program-page/double-counting';
import { textLinkClass } from '@/components/program-page/section';
import AdvisementCard from '@/components/undergraduate/advisement-card';
import Specializations from '@/components/undergraduate/specializations';
import Minors from '@/components/undergraduate/minors';
import Honors from '@/components/undergraduate/honors';
import Abet from '@/components/undergraduate/abet';

const program = (id: string) => {
    const found = undergraduatePrograms.find((p) => p.id === id);
    if (!found) throw new Error(`Unknown program id: ${id}`);
    return found;
};

const aas = program('aas-computer-technology');
const bs = program('bs-computer-science');
const csMath = program('bs-cs-math');
const isi = program('bs-isi');

// Page contents, in page order. Ids match the section anchors.
const sections: NavSection[] = [
    { id: aas.id, label: 'AAS in Computer Technology', icon: <Laptop /> },
    {
        id: bs.id,
        label: 'BS in Computer Science',
        icon: <GraduationCap />,
        children: [{ id: 'specializations', label: 'Specializations' }],
    },
    { id: csMath.id, label: 'BS in CS-Mathematics', icon: <Sigma /> },
    { id: isi.id, label: 'BS in Information Systems & Informatics', icon: <Database /> },
    { id: 'minors', label: 'Minors', icon: <Layers /> },
    { id: 'double-counting-policy', label: 'BS/MS Double-Counting', icon: <Repeat2 /> },
    { id: 'honors', label: 'Graduate with Honors', icon: <Award /> },
    { id: 'abet', label: 'ABET Accreditation', icon: <ShieldCheck /> },
];

export default function UndergraduatePage() {
    return (
        <ProgramPage title="Undergraduate Programs" sections={sections} aside={<AdvisementCard />}>
            <ProgramCard
                id={aas.id}
                category={aas.category}
                title={aas.title}
                description={aas.description}
                image={aas.image}
                imagePosition={aas.imagePosition}
                links={aas.links}
            />
            <ProgramCard
                id={bs.id}
                category={bs.category}
                title={bs.title}
                subtitle={
                    <>
                        Accredited by the Computing Accreditation Commission of{' '}
                        <ExternalLink href={abetAccreditation.href} className={textLinkClass}>
                            ABET
                        </ExternalLink>
                    </>
                }
                description={bs.description}
                image={bs.image}
                imagePosition={bs.imagePosition}
                imageSide="right"
                imageBadge={{ icon: ShieldCheck, label: 'ABET Accredited' }}
                links={bs.links}
            />
            <Specializations />
            <ProgramCard
                id={csMath.id}
                category={csMath.category}
                title={csMath.title}
                description={csMath.description}
                image={csMath.image}
                links={csMath.links}
            />
            <ProgramCard
                id={isi.id}
                category={isi.category}
                title={isi.title}
                description={isi.description}
                image={isi.image}
                imageSide="right"
                links={isi.links}
            />
            <Minors />
            <DoubleCounting />
            <Honors />
            <Abet />
        </ProgramPage>
    );
}
