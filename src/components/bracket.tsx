/** One bracket of the [b] mark, with the mark's own proportions. */
export default function Bracket({
  side,
  className = '',
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 13.355 62.322"
      fill="currentColor"
      className={`bracket bracket-${side} ${className}`}
    >
      <path
        d="M0 0H13.355V6.677H6.677V55.645H13.355V62.322H0Z"
        transform={side === 'right' ? 'matrix(-1 0 0 1 13.355 0)' : undefined}
      />
    </svg>
  );
}
