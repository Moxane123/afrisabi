import countries from "../data/africa-map.json";

// Afrisabi logo: the continent itself, drawn from real country borders,
// set in a deep-green rounded square with a gold sun dot over West Africa.
export default function Logo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Afrisabi logo"
      className="shrink-0 drop-shadow-sm"
    >
      <defs>
        <linearGradient id="afrisabi-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#20663d" />
          <stop offset="100%" stopColor="#379e5f" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="24" fill="url(#afrisabi-logo-bg)" />
      <g transform="translate(14 8) scale(0.095)">
        {countries.map((c) => (
          <path key={c.code} d={c.path} fill="#ffffff" stroke="#20663d" strokeWidth="6" />
        ))}
      </g>
      <circle cx="34" cy="34" r="5.5" fill="#f5b942" stroke="#ffffff" strokeWidth="2" />
    </svg>
  );
}
