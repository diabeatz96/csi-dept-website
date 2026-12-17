import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { msProgram } from '@/data/programs';
import ProgramCard from '@/components/program-page/program-card';
import { textLinkClass } from '@/components/program-page/section';

// MS program card. Only the overview paragraph is shown; course counts are in Degree Requirements.
export default function MsProgram() {
  return (
    <ProgramCard
      id="ms-computer-science"
      category="Master's Degree"
      title="Master of Science (MS) in Computer Science"
      description={
        <p>
          {msProgram.description[0].replace(/\.$/, "")} (
          <Link href="#phd-computer-science" className={textLinkClass}>
            Ph.D.
          </Link>
          ).
        </p>
      }
      image={msProgram.image}
      imageSide="right"
      imageBadge={{ icon: BookOpen, label: '10 courses · 30 credits' }}
      linksHeading="Program resources"
      links={msProgram.links}
    />
  );
}
