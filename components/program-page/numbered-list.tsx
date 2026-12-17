import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Checklist-style numbered list: each item a small card with a blue number circle.
// `tone` is the item background: white on gray cards, gray on white cards.
export default function NumberedList({
  items,
  tone = 'white',
  className,
}: {
  items: { key: string; content: ReactNode }[];
  tone?: 'white' | 'gray';
  className?: string;
}) {
  return (
    // role="list" keeps list semantics in Safari, which drops them when list-style is none
    <ol role="list" className={cn('flex flex-col gap-1.5', className)}>
      {items.map((item, index) => (
        <li
          key={item.key}
          className={cn(
            'flex gap-2.5 rounded-[10px] border border-slate-200 px-3 py-2.5 text-[14px] leading-normal text-slate-700',
            tone === 'white' ? 'bg-white' : 'bg-slate-50'
          )}
        >
          {/* The <ol> already gives screen readers the number, so this visible one is hidden from them */}
          <span
            aria-hidden="true"
            className="flex size-[22px] flex-none items-center justify-center rounded-full bg-[#0369A1] text-[11.5px] font-bold text-white"
          >
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">{item.content}</div>
        </li>
      ))}
    </ol>
  );
}

// Small heading with an icon tile, above a list
export function ListHeading({
  icon,
  centered = false,
  as: Tag = 'h3',
  className,
  children,
}: {
  icon: ReactNode;
  centered?: boolean;
  as?: 'h3' | 'h4';
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('flex items-center gap-2.5', centered && 'justify-center', className)}>
      <span
        aria-hidden="true"
        className="flex size-8 flex-none items-center justify-center rounded-[9px] bg-[#0369A1] text-white [&_svg]:size-4"
      >
        {icon}
      </span>
      <Tag className="text-lg font-bold text-slate-900">{children}</Tag>
    </div>
  );
}
