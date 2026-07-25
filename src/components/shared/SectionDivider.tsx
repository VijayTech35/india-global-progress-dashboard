interface SectionDividerProps {
  flip?: boolean;
  className?: string;
}

export function SectionDivider({ flip = false, className }: SectionDividerProps) {
  return (
    <div className={`w-full overflow-hidden ${flip ? "rotate-180" : ""} ${className ?? ""}`}>
      <svg
        viewBox="0 0 1440 60"
        className="h-8 w-full md:h-12"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="divider-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8973B" stopOpacity="0" />
            <stop offset="30%" stopColor="#E8973B" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#2FA88A" stopOpacity="0.15" />
            <stop offset="70%" stopColor="#2FA88A" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#2FA88A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sweep-dot-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8973B" stopOpacity="0" />
            <stop offset="45%" stopColor="#E8973B" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#2FA88A" stopOpacity="1" />
            <stop offset="55%" stopColor="#2FA88A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#2FA88A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,30 Q360,0 720,30 T1440,30"
          fill="none"
          stroke="url(#divider-grad)"
          strokeWidth="1"
        />
        <path
          d="M0,35 Q360,10 720,35 T1440,35"
          fill="none"
          stroke="url(#divider-grad)"
          strokeWidth="0.5"
          opacity="0.5"
        />
        {/* Animated sweep dot */}
        <circle r="3" fill="url(#sweep-dot-grad)" opacity="0.8">
          <animateMotion
            dur="4s"
            repeatCount="indefinite"
            path="M0,30 Q360,0 720,30 T1440,30"
          />
        </circle>
        {/* Center dot */}
        <circle cx="720" cy="30" r="2" fill="#E8973B" opacity="0.3" />
      </svg>
    </div>
  );
}
