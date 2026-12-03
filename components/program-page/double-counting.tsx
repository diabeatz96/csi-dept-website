import { doubleCountingPolicy } from '@/data/programs';
import LinkRow from './link-row';
import Section from './section';

export default function DoubleCounting() {
  return (
    <Section
      id="double-counting-policy"
      eyebrow="BS/MS Accelerated"
      title={doubleCountingPolicy.title}
      intro={doubleCountingPolicy.description}
    >
      <LinkRow links={[{ label: 'Open PDF Flyer', href: doubleCountingPolicy.flyerHref }]} />
      <div>
        <h3 className="mb-3 text-center text-xl font-bold text-slate-900">Criteria</h3>
        <ol className="max-w-3xl list-decimal space-y-2 pl-6 text-lg leading-relaxed text-slate-700 marker:font-bold marker:text-[#0369A1]">
          {doubleCountingPolicy.criteria.map((criterion) => (
            <li key={criterion}>{criterion}</li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
