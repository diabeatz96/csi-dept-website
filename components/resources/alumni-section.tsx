'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { alumniIntro } from '@/data/resources';
import AlumniModal from './alumni-modal';
import { alumniGoldBackground, alumniGoldIconClass } from './alumni-gold';
import ResourceIcon from './resource-icon';

// Gold Alumni card at the top of the Resources page. Clicking anywhere on it opens the
// alumni modal. It sits outside the numbered sections, so Tutoring stays section 1.
//
// A client component: it keeps the modal's open state. The modal is a native <dialog>
// opened with showModal(), which gives focus handling, Escape to close and an inert page
// behind it without a library.
export default function AlumniSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const close = () => dialogRef.current?.close(); // fires the dialog's close event, which resets isOpen

  // Opening renders the modal's content first, then shows the dialog, so showModal() can move
  // keyboard focus to the close button. While open, the page behind it can't scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <section id="alumni" aria-labelledby="alumni-heading" className="scroll-mt-36 pb-4 pt-10 lg:scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="relative flex flex-wrap items-center gap-x-12 gap-y-7 rounded-3xl border border-[#DDBB62] p-6 text-slate-900 shadow-[0_22px_48px_-22px_rgba(146,104,16,0.5),inset_0_1px_0_rgba(255,255,255,0.8)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-9"
          style={{ background: alumniGoldBackground }}
        >
          <div className="min-w-0 flex-[1.4_1_400px]">
            <div className="flex items-center gap-4">
              <span className={cn('flex flex-none rounded-xl bg-white/70 p-3.5', alumniGoldIconClass)}>
                <GraduationCap aria-hidden="true" size={30} />
              </span>
              <h2 id="alumni-heading" className="text-5xl font-bold leading-none tracking-tight">
                {alumniIntro.title}
              </h2>
            </div>
            <p className="mb-6 mt-4.5 max-w-xl text-pretty text-lg leading-relaxed text-slate-800">
              {alumniIntro.description}
            </p>
            {/* The ::after covers the card, so clicking anywhere on it opens the modal */}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#0369A1] px-5 py-3 text-base font-bold text-white transition-colors after:absolute after:inset-0 after:rounded-3xl hover:bg-sky-800"
            >
              {alumniIntro.ctaLabel}
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </div>

          <ul className="flex min-w-0 flex-[1_1_280px] flex-col gap-2.5">
            {alumniIntro.highlights.map((item) => (
              <li key={item.title} className="flex items-center gap-3.5 rounded-[14px] bg-white/60 px-4 py-3.5">
                <ResourceIcon name={item.iconName} size={22} className={cn('flex-none', alumniGoldIconClass)} />
                <span>
                  <span className="block text-[17px] font-bold leading-snug">{item.title}</span>
                  <span className="block text-[15px] leading-snug text-slate-700">{item.subtitle}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AlumniModal ref={dialogRef} isOpen={isOpen} onClose={close} onClosed={() => setIsOpen(false)} />
    </section>
  );
}
