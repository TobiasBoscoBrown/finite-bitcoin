/** Compact SVG network glyph used beside the FINITE wordmark and as a section accent. */
export default function NetworkMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="#F7931A" strokeWidth="1" strokeOpacity="0.55">
        <line x1="6" y1="9" x2="16" y2="6" />
        <line x1="16" y1="6" x2="26" y2="11" />
        <line x1="6" y1="9" x2="11" y2="22" />
        <line x1="11" y1="22" x2="22" y2="25" />
        <line x1="22" y1="25" x2="26" y2="11" />
        <line x1="16" y1="6" x2="11" y2="22" />
        <line x1="16" y1="6" x2="22" y2="25" />
      </g>
      <g fill="#F7931A">
        <circle cx="16" cy="6" r="2.4" />
        <circle cx="6" cy="9" r="1.6" />
        <circle cx="26" cy="11" r="1.6" />
        <circle cx="11" cy="22" r="1.6" />
        <circle cx="22" cy="25" r="1.6" />
      </g>
    </svg>
  );
}
