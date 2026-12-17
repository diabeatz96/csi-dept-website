import { BookOpen } from 'lucide-react';
import { getFacultyById } from '@/data/people';
import { graduateAdvisorId, graduateCatalogHref } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import AdvisementCard from '@/components/program-page/advisement-card';
import { resourceButtonClass } from '@/components/program-page/resource-links';

const advisor = getFacultyById(graduateAdvisorId);
if (!advisor) throw new Error(`Unknown faculty id: ${graduateAdvisorId}`);
const { name, office, email } = advisor;

export default function GraduateAdvisementCard() {
  return (
    <AdvisementCard title="Graduate advisement" name={`Prof. ${name}`} office={office} email={email}>
      <ExternalLink href={graduateCatalogHref} className={`${resourceButtonClass} justify-center`}>
        <BookOpen aria-hidden="true" size={16} />
        Graduate Catalog
      </ExternalLink>
    </AdvisementCard>
  );
}
