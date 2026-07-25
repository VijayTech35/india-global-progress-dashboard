export function SearchEmptyState() {
  return (
    <svg viewBox="0 0 240 200" className="mx-auto h-40 w-40" aria-hidden="true">
      <defs>
        <linearGradient id="search-empty-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8973B" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#2FA88A" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Magnifying glass */}
      <circle cx="95" cy="85" r="40" fill="none" stroke="#1C2B45" strokeWidth="3" />
      <circle cx="95" cy="85" r="40" fill="url(#search-empty-grad)" />
      <line x1="124" y1="114" x2="155" y2="145" stroke="#1C2B45" strokeWidth="3" strokeLinecap="round" />

      {/* Glass reflection */}
      <path d="M78,72 Q85,65 95,68" fill="none" stroke="#F5F1E8" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />

      {/* Data dots */}
      {[
        { cx: 82, cy: 80, r: 2 },
        { cx: 95, cy: 75, r: 2.5 },
        { cx: 108, cy: 82, r: 1.8 },
        { cx: 88, cy: 92, r: 1.5 },
        { cx: 102, cy: 90, r: 2 },
      ].map((dot, i) => (
        <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#E8973B" opacity={0.3 + i * 0.1} />
      ))}

      {/* Abstract data bars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={170 + i * 12}
          y={160 - (15 + Math.sin(i * 1.2) * 10)}
          width="8"
          height={15 + Math.sin(i * 1.2) * 10}
          rx="2"
          fill="#E8973B"
          opacity={0.1 + i * 0.05}
        />
      ))}
    </svg>
  );
}

export function DataIllustration() {
  return (
    <svg viewBox="0 0 300 160" className="mx-auto h-32 w-60" aria-hidden="true">
      <defs>
        <linearGradient id="data-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E8973B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#2FA88A" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[40, 70, 100, 130].map((y) => (
        <line key={y} x1="20" y1={y} x2="280" y2={y} stroke="#1C2B45" strokeWidth="0.5" opacity="0.5" />
      ))}

      {/* Data line */}
      <path
        d="M30,110 Q60,95 90,100 T150,70 T210,55 T270,40"
        fill="none"
        stroke="url(#data-line-grad)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Data points */}
      {[
        { cx: 30, cy: 110 },
        { cx: 90, cy: 100 },
        { cx: 150, cy: 70 },
        { cx: 210, cy: 55 },
        { cx: 270, cy: 40 },
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r="4" fill="#E8973B" opacity={0.5 + i * 0.1} />
      ))}

      {/* Bar chart overlay */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={35 + i * 42}
          y={130 - (10 + i * 5)}
          width="12"
          height={10 + i * 5}
          rx="2"
          fill="#2FA88A"
          opacity={0.1 + i * 0.03}
        />
      ))}
    </svg>
  );
}
