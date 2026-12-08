/**
 * Aging for the navy wood planks: sun-faded patches, raised grain,
 * a few scratches and nail holes at the board joints. It sits behind
 * all content, so cards and text stay sharp.
 */
export function Background() {
  return (
    <svg className="wood-aging" aria-hidden="true">
      <defs>
        <filter id="wood-fade" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".004 .012" numOctaves={3} seed={12} />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .78  0 0 0 0 .79  0 0 0 0 .80  0 0 0 2.6 -1.25"
          />
        </filter>
        <filter id="wood-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".012 .6" numOctaves={2} seed={3} />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .85  0 0 0 0 .86  0 0 0 0 .88  0 0 0 4 -2.3"
          />
        </filter>
        <pattern id="wood-scratches" width="420" height="340" patternUnits="userSpaceOnUse">
          <g stroke="#c9ccd3" strokeWidth="1" opacity=".22">
            <path d="M30 40 L118 62" />
            <path d="M210 18 L262 30" />
            <path d="M300 150 L402 128" />
            <path d="M60 230 L140 248" />
            <path d="M180 300 L232 286" />
            <path d="M350 260 L398 270" />
          </g>
          <g stroke="#0d0f14" strokeWidth="1" opacity=".35">
            <path d="M31 41 L119 63" />
            <path d="M301 151 L403 129" />
          </g>
        </pattern>
        <pattern id="wood-nails" width="120" height="760" patternUnits="userSpaceOnUse">
          <g fill="#0d0f14" opacity=".7">
            <rect x="12" y="368" width="4" height="4" />
            <rect x="104" y="368" width="4" height="4" />
            <rect x="12" y="391" width="4" height="4" />
            <rect x="104" y="391" width="4" height="4" />
          </g>
          <g fill="#8a7a62" opacity=".35">
            <rect x="16" y="372" width="2" height="2" />
            <rect x="108" y="395" width="2" height="2" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" filter="url(#wood-fade)" opacity=".22" />
      <rect width="100%" height="100%" filter="url(#wood-grain)" opacity=".18" />
      <rect width="100%" height="100%" fill="url(#wood-scratches)" />
      <rect width="100%" height="100%" fill="url(#wood-nails)" />
    </svg>
  );
}
