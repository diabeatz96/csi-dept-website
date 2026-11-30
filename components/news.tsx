'use client';

import { useState, type AnimationEvent, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { getNewsNewestFirst, type NewsItem } from '@/data/news';
import { cn } from '@/lib/utils';

// Seconds each story stays on screen before the slideshow moves on
const SLIDE_SECONDS = 7;

// Static data, so it only needs sorting once
const slides = getNewsNewestFirst();

const isExternal = (href: string) => href.startsWith('http://') || href.startsWith('https://');

// Wraps a slide in the right kind of link: next/link for pages on this site, <a> for other sites
function SlideLink({ item, hidden, className, children }: {
  item: NewsItem;
  hidden: boolean;
  className: string;
  children: ReactNode;
}) {
  if (!item.link) return <div className={className}>{children}</div>;
  if (isExternal(item.link)) {
    return (
      <a href={item.link} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.link} tabIndex={hidden ? -1 : undefined} className={className}>
      {children}
    </Link>
  );
}

// Full-screen news and student spotlight slideshow at the top of the homepage
export default function DepartmentNewsSection() {
  const total = slides.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  // Photos are only mounted once they are the current slide or next to it, so the
  // page doesn't download every news image up front. They stay mounted after that.
  const [mounted, setMounted] = useState(() => new Set([0, 1 % total, (total - 1) % total]));

  const goTo = (target: number) => {
    const next = ((target % total) + total) % total;
    if (next === currentIndex) return;
    setPreviousIndex(currentIndex);
    setCurrentIndex(next);
    setMounted((prev) => new Set(prev).add(next).add((next + 1) % total).add((next - 1 + total) % total));
  };

  // Autoplay is driven by the progress bar: when the current segment's CSS animation
  // finishes, move to the next story. Pausing the animation (button, hover, keyboard
  // focus) therefore pauses the slideshow too, and with reduced motion there is no
  // animation, so the slideshow does not rotate on its own.
  const handleProgressEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) goTo(currentIndex + 1);
  };

  // Shared by the progress bar and the photo zoom so they stop together. Hover and keyboard
  // focus pause them through classes; the pause button uses an inline style, because the
  // animate-* utility's `animation` shorthand would otherwise reset the play state.
  const playState = 'group-hover:[animation-play-state:paused] group-has-[:focus-visible]:[animation-play-state:paused]';
  const animationStyle = {
    animationDuration: `${SLIDE_SECONDS}s`,
    animationPlayState: isPaused ? 'paused' : undefined,
  };

  const current = slides[currentIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="news-heading"
      className="group relative h-[calc(100svh-var(--nav-h,64px))] min-h-[520px] w-full overflow-hidden bg-slate-950 text-white"
    >
      {slides.map((item, index) => {
        const isCurrent = index === currentIndex;
        const isPrevious = index === previousIndex;
        const hidden = !isCurrent;
        return (
          <div
            key={item.id}
            aria-hidden={hidden}
            className={cn(
              'absolute inset-0 transition-[opacity,visibility] duration-1000 ease-in-out motion-reduce:transition-none',
              // The previous story stays fully visible underneath while the current one fades in on top
              isCurrent ? 'visible z-20 opacity-100' : isPrevious ? 'visible z-10 opacity-100' : 'invisible z-0 opacity-0'
            )}
          >
            <SlideLink item={item} hidden={hidden} className="group/slide block h-full w-full text-white">
              {mounted.has(index) && (
                <div
                  className={cn('absolute inset-0', isCurrent && 'animate-ken-burns motion-reduce:animate-none', playState)}
                  style={animationStyle}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              )}

              {/* Darkens the bottom (and a little of the top) so the white text stays readable on any photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-slate-950/95 via-slate-950/55 via-35% to-slate-950/40"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 px-5 pb-32 sm:px-10 md:max-w-[min(920px,calc(100%-360px))] md:pb-14 lg:px-[72px]">
                <div className="flex flex-wrap items-center gap-3.5">
                  <span className="rounded-md bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0369A1] sm:text-sm">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-2 text-base font-semibold text-slate-100">
                    <Calendar size={18} aria-hidden="true" />
                    <time>{item.date}</time>
                  </span>
                </div>

                <h3 className="line-clamp-3 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-balance underline-offset-[6px] group-hover/slide:underline group-focus-visible/slide:underline group-focus-visible/slide:decoration-[3px] sm:text-4xl lg:text-5xl xl:text-[58px]">
                  {item.title}
                </h3>

                {item.link && (
                  <span className="inline-flex items-center gap-2.5 text-base font-semibold transition-[gap] group-hover/slide:gap-3.5">
                    Read the story
                    <ArrowRight size={18} aria-hidden="true" />
                    {isExternal(item.link) && <span className="sr-only">(opens in new tab)</span>}
                  </span>
                )}
              </div>
            </SlideLink>
          </div>
        );
      })}

      {/* Section heading over the top of the photo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-3.5 px-5 py-7 sm:px-10 lg:px-[72px]">
        <span aria-hidden="true" className="h-[3px] w-7 rounded-full bg-white" />
        <h2 id="news-heading" className="text-sm font-bold uppercase tracking-[0.14em]">
          Department News &amp; Student Spotlights
        </h2>
      </div>

      {/* Controls: always visible, since WCAG 2.2.2 requires a way to stop content that moves on its own */}
      <div className="absolute inset-x-5 bottom-14 z-30 flex items-center justify-between gap-4 sm:inset-x-10 md:left-auto md:justify-end lg:right-[72px]">
        {/* Announced to screen readers only while paused, so autoplay doesn't keep interrupting them */}
        <p aria-live={isPaused ? 'polite' : 'off'} aria-atomic="true" className="text-[15px] font-semibold tabular-nums tracking-wide">
          <span aria-hidden="true">
            {String(currentIndex + 1).padStart(2, '0')}{' '}
            <span className="text-slate-300">/ {String(total).padStart(2, '0')}</span>
          </span>
          <span className="sr-only">
            Story {currentIndex + 1} of {total}: {current.title}
          </span>
        </p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            aria-label="Previous story"
            className={controlClass}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            className={controlClass}
          >
            {isPaused ? <Play size={18} fill="currentColor" aria-hidden="true" /> : <Pause size={18} fill="currentColor" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            aria-label="Next story"
            className={controlClass}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Progress: one segment per story. The running segment times the autoplay (see handleProgressEnd). */}
      <div aria-hidden="true" className="absolute inset-x-5 bottom-6 z-30 flex gap-1 sm:inset-x-10 sm:gap-1.5 lg:inset-x-[72px]">
        {slides.map((item, index) => (
          <div key={item.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
            <div
              onAnimationEnd={index === currentIndex ? handleProgressEnd : undefined}
              style={index === currentIndex ? animationStyle : undefined}
              className={cn(
                'h-full rounded-full bg-white',
                index < currentIndex && 'w-full',
                index > currentIndex && 'w-0',
                index === currentIndex && cn('w-0 animate-slide-progress motion-reduce:w-full motion-reduce:animate-none', playState)
              )}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

const controlClass =
  'flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg transition hover:-translate-y-px hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white';
