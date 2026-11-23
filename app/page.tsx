import DepartmentNewsSection from '@/components/news';
import { AboutSection } from '@/components/home/about-section';
import FeaturedPrograms from '@/components/home/featured-programs';
import CareerOutcomesSection from '@/components/home/career-outcomes';

// --- Main Page Layout ---
export default function CSIDepartmentPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#2d2f31] max-w-8xl mx-auto">
      {/* Top padding clears the fixed navbar's one-row height. When the navbar wraps to more
          rows on smaller screens, app/layout.tsx adds the extra (from --nav-h). */}
      <div className='pt-16'>
        {/* Visually hidden H1 for accessibility */}
        <h1 className="sr-only">Department of Computer Science - CUNY College of Staten Island</h1>

        {/* 1. News & Student Spotlights */}
        <DepartmentNewsSection />

        {/* 2. Featured Programs */}
        <FeaturedPrograms />

        {/* 3. About - Campus slideshow, ABET, why choose us */}
        <AboutSection />

        {/* 4. Career Outcomes - Graduate stats and employers */}
        <CareerOutcomesSection />
      </div>
    </div>
  );
}
