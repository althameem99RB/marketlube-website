/** Xale's mark (a circle and two facing arcs, as on @xalecrm) and its wordmark; colours come from the slide's theme */
export function XaleLogo() {
  return (
    <span className="xd-logo">
      <svg viewBox="0 0 100 100" aria-hidden>
        <circle className="xd-logo-ring" cx="50" cy="50" r="50" />
        <g className="xd-logo-mark" fill="none" strokeWidth="9" strokeLinecap="round">
          <path d="M30 37 Q50 51 70 37" />
          <path d="M30 63 Q50 49 70 63" />
        </g>
      </svg>
      xale
    </span>
  );
}
