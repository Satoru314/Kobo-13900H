// tone is the stroke color class: stroke-white on dark buttons, stroke-ink on light ones.
export function Spinner({ tone }: { tone: 'stroke-white' | 'stroke-ink' }) {
  return (
    <svg className={`block animate-spin ${tone}`} width="14" height="14" viewBox="0 0 16 16" aria-label="処理中">
      <circle cx="8" cy="8" r="6" strokeOpacity="0.25" strokeWidth="2" fill="none" />
      <path d="M8 2a6 6 0 0 1 6 6" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
