// Soft gold used by the Alumni card and its modal header: a pale glow from the top right over gold.
// Inline style rather than a Tailwind class, since an arbitrary value with a comma-separated
// background list is hard to read.
export const alumniGoldBackground =
  'radial-gradient(90% 150% at 82% -10%, #FFFDF3 0%, rgba(255, 253, 243, 0.55) 38%, rgba(255, 253, 243, 0) 72%), #F6DF9C';

// Dark gold for icons on the gold background (6.8:1 on #F6DF9C)
export const alumniGoldIconClass = 'text-[#6B4700]';
