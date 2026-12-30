const base = {
  viewBox: '0 0 16 16',
  width: 16,
  height: 16,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg {...base} className={`arrow-right shrink-0 ${className}`}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** Marks a link that leaves butov.dev. */
export function ArrowOut({ className = '' }: { className?: string }) {
  return (
    <svg {...base} className={`arrow-out shrink-0 ${className}`}>
      <path d="M5 11l6-6M6 5h5v5" />
    </svg>
  );
}
