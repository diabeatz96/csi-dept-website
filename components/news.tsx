import NewsSlideshow from '@/components/news-slideshow';
import { getNewsNewestFirst } from '@/data/news';

// Static data, so it only needs sorting once
const slides = getNewsNewestFirst();

// Boxed news and student spotlight slideshow at the top of the homepage
export default function DepartmentNewsSection() {
  return (
    <div id="news" className="mx-auto mb-6 max-w-[1600px] px-4 pt-6 md:mb-8 md:px-6 md:pt-8">
      <NewsSlideshow
        slides={slides}
        label="Department news and student spotlights"
        className="h-[70svh] min-h-[440px] max-h-[820px]"
        sizes="(max-width: 1600px) 100vw, 1600px"
        priority
      />
    </div>
  );
}
