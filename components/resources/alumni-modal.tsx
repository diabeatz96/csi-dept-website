'use client';

import type { MouseEvent, ReactNode, Ref } from 'react';
import { ArrowRight, ArrowUpRight, ClipboardPen, GraduationCap, HandCoins, Linkedin, Users, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import NewsSlideshow from '@/components/news-slideshow';
import {
  alumniIntro,
  alumniKeepInTouch,
  alumniNetwork,
  alumniPassItOn,
  alumniStories,
} from '@/data/resources';
import { alumniGoldBackground, alumniGoldIconClass } from './alumni-gold';
import ExternalLink from './external-link';

const sectionHeadingClass = 'text-2xl font-bold text-slate-900';
const passItOnCardClass =
  'flex min-w-0 flex-col gap-3.5 rounded-3xl border border-slate-300 bg-white p-6 text-slate-900 sm:p-7';
const cardLinkClass =
  'mt-auto inline-flex min-h-11 items-center gap-2 text-base font-bold text-[#0369A1] underline-offset-4 hover:underline';
const primaryButtonClass =
  'inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0369A1] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-sky-800';

function IconTile({ children }: { children: ReactNode }) {
  return <span className="flex self-start rounded-xl bg-slate-100 p-3 text-slate-700">{children}</span>;
}

// Everything from the department's alumni page, in a native <dialog>. `ref` is the dialog
// element, which AlumniSection opens with showModal(). In React 19 a function component
// can take `ref` as an ordinary prop.
export default function AlumniModal({
  ref,
  isOpen,
  onClose,
  onClosed,
}: {
  ref: Ref<HTMLDialogElement>;
  isOpen: boolean;
  onClose: () => void; // Asks the dialog to close
  onClosed: () => void; // Runs once it has closed, however that happened (button, Escape, backdrop)
}) {
  // The dialog fills the window and scrolls; the panel sits inside it. A click on the dialog
  // or the padding around the panel is a click on the backdrop, so it closes the modal.
  const closeOnBackdrop = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const { formHref } = alumniKeepInTouch;

  return (
    <dialog
      ref={ref}
      aria-labelledby="alumni-modal-title"
      onClose={onClosed}
      onClick={closeOnBackdrop}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-slate-900 backdrop:bg-slate-900/60"
    >
      {/* Content only renders while open, so the slideshow starts from story 1 each time
          and its photos aren't downloaded until someone opens the modal */}
      {isOpen && (
        <div onClick={closeOnBackdrop} className="flex min-h-full items-start justify-center px-4 py-10">
          <div className="w-full max-w-[960px] overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-20px_rgba(15,23,42,0.55)] animate-in fade-in-0 zoom-in-95 duration-200 motion-reduce:animate-none">
            <header
              className="flex items-start justify-between gap-5 border-b border-[#DDBB62] px-6 py-7 sm:px-8"
              style={{ background: alumniGoldBackground }}
            >
              <div className="flex items-center gap-4.5">
                <span className={cn('flex flex-none rounded-xl bg-white/70 p-3.5', alumniGoldIconClass)}>
                  <GraduationCap aria-hidden="true" size={28} />
                </span>
                <div>
                  <h2 id="alumni-modal-title" className="text-[32px] font-bold leading-tight">
                    {alumniIntro.title}
                  </h2>
                  <p className="mt-1 text-[17px] leading-normal text-slate-700">{alumniIntro.tagline}</p>
                </div>
              </div>
              {/* First focusable element, so showModal() puts keyboard focus here */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close alumni information"
                className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border border-[#B88A2A] bg-white text-slate-900 transition-colors hover:bg-amber-50"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </header>

            <div className="flex flex-col gap-8 p-6 sm:p-8">
              {alumniStories.length > 0 && (
                <div className="flex flex-col gap-4">
                  <h3 id="alumni-news-heading" className={sectionHeadingClass}>
                    Alumni News and Notes
                  </h3>
                  <NewsSlideshow
                    slides={alumniStories}
                    labelledBy="alumni-news-heading"
                    className="h-[400px]"
                    sizes="(max-width: 960px) 100vw, 900px"
                    headingLevel="h4"
                  />
                </div>
              )}

              <div
                id="alumni-keep-in-touch"
                className="flex flex-wrap items-center gap-x-8 gap-y-5 rounded-3xl border border-[#E6CB85] bg-[#FFF8E3] p-6 sm:p-7"
              >
                <div className="min-w-0 flex-[1_1_380px]">
                  <h3 className={cn(sectionHeadingClass, 'mb-2')}>{alumniKeepInTouch.title}</h3>
                  <p className="text-pretty text-[17px] leading-relaxed text-slate-700">
                    {alumniKeepInTouch.description}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {formHref ? (
                    <>
                      <ExternalLink href={formHref} className={primaryButtonClass}>
                        <ClipboardPen aria-hidden="true" size={18} />
                        {alumniKeepInTouch.ctaLabel}
                      </ExternalLink>
                      <span className="text-sm text-slate-600">Google Form, opens in a new tab</span>
                    </>
                  ) : (
                    <span className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-dashed border-slate-400 px-5 py-3 text-base font-semibold text-slate-700">
                      <ClipboardPen aria-hidden="true" size={18} />
                      Contact form coming soon
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className={sectionHeadingClass}>{alumniPassItOn.title}</h3>
                <div className="flex flex-wrap gap-4">
                  <div className={cn(passItOnCardClass, 'flex-[1_1_280px]')}>
                    <IconTile>
                      <Users aria-hidden="true" size={24} />
                    </IconTile>
                    <h4 className="text-[22px] font-bold leading-tight">{alumniPassItOn.volunteer.title}</h4>
                    <p className="text-pretty text-[17px] leading-relaxed text-slate-700">
                      {alumniPassItOn.volunteer.description}
                    </p>
                    {formHref && (
                      <ExternalLink href={formHref} className={cardLinkClass}>
                        {alumniPassItOn.volunteer.ctaLabel}
                        <ArrowRight aria-hidden="true" size={18} className="flex-none" />
                      </ExternalLink>
                    )}
                  </div>

                  <div className={cn(passItOnCardClass, 'flex-[1.7_1_400px]')}>
                    <IconTile>
                      <HandCoins aria-hidden="true" size={24} />
                    </IconTile>
                    <h4 className="text-[22px] font-bold leading-tight">{alumniPassItOn.giving.title}</h4>
                    <p className="text-pretty text-[17px] leading-relaxed text-slate-700">
                      {alumniPassItOn.giving.description}
                    </p>
                    <p className="rounded-xl bg-sky-50 px-4 py-3.5 text-base leading-normal">
                      For Gift Designation, choose <strong>{alumniPassItOn.giving.giftDesignation.option}</strong> and
                      enter <strong>{alumniPassItOn.giving.giftDesignation.recipient}</strong> as the recipient.
                    </p>
                    <ExternalLink href={alumniPassItOn.giving.href} className={cardLinkClass}>
                      {alumniPassItOn.giving.ctaLabel}
                      <ArrowUpRight aria-hidden="true" size={18} className="flex-none" />
                    </ExternalLink>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-slate-900 p-6 text-white sm:px-8 sm:py-7">
                {/* Icon above the text on phones, beside it from sm up */}
                <div className="flex min-w-0 flex-[1_1_320px] flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                  <span className="flex flex-none rounded-2xl bg-white/10 p-3.5 text-blue-300">
                    <Linkedin aria-hidden="true" size={28} />
                  </span>
                  <div>
                    <h3 className="mb-1 text-[22px] font-bold">{alumniNetwork.title}</h3>
                    <p className="text-base leading-relaxed text-slate-200">{alumniNetwork.description}</p>
                  </div>
                </div>
                <ExternalLink href={alumniNetwork.href} className={primaryButtonClass}>
                  {alumniNetwork.ctaLabel}
                  <ArrowUpRight aria-hidden="true" size={18} />
                </ExternalLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
