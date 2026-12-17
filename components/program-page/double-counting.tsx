import { FileText, ListChecks, Zap } from 'lucide-react';
import { doubleCountingPolicy } from '@/data/programs';
import FeatureCard from './feature-card';
import Highlight from './highlight';
import NumberedList, { ListHeading } from './numbered-list';

// Shown on both the Undergraduate and Graduate pages
export default function DoubleCounting() {
  return (
    <FeatureCard
      id="double-counting-policy"
      pill={{ icon: Zap, label: 'BS/MS Accelerated Program' }}
      title="Computer Science Graduate Course"
      accent="Double-Counting Policy"
      action={{ icon: FileText, label: 'Open PDF flyer', href: doubleCountingPolicy.flyerHref }}
    >
      <p className="text-pretty text-[15px] leading-relaxed text-slate-700">
        <Highlight text={doubleCountingPolicy.description} phrases={doubleCountingPolicy.highlights} />
      </p>
      <ListHeading icon={<ListChecks />}>Criteria</ListHeading>
      <NumberedList items={doubleCountingPolicy.criteria.map((criterion) => ({ key: criterion, content: criterion }))} />
    </FeatureCard>
  );
}
