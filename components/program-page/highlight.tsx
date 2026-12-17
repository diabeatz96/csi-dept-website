import { cn } from '@/lib/utils';

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Renders `text` with each of `phrases` in bold. The phrases live in data/ next to the text,
// so the wording stays plain strings (and searchable) while the page can still emphasize parts.
export default function Highlight({
  text,
  phrases,
  className,
}: {
  text: string;
  phrases: string[];
  className?: string;
}) {
  if (phrases.length === 0) return <>{text}</>;
  // Longest first, so "CSC 450 cannot substitute..." wins over "CSC 450"
  const pattern = new RegExp(
    `(${[...phrases].sort((a, b) => b.length - a.length).map(escape).join('|')})`,
    'g'
  );
  return (
    <>
      {text.split(pattern).map((part, index) =>
        phrases.includes(part) ? (
          <strong key={index} className={cn('font-semibold text-slate-900', className)}>
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}
