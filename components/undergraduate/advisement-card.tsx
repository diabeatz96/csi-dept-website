import { csAdvisor } from '@/data/resources';
import AdvisementCard from '@/components/program-page/advisement-card';

// Same advisor as the Resources page; contact details come from data/people/staff.ts
export default function UndergraduateAdvisementCard() {
  return (
    <AdvisementCard
      title="Undergraduate advisement"
      name={csAdvisor.name}
      office={csAdvisor.office}
      email={csAdvisor.email}
    />
  );
}
