import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      {/* 404 Illustration */}
      <div className="relative mb-8">
        <div className="relative">
          <span className="type-number-xl block text-[10rem] font-bold leading-none text-horizon/30 md:text-[14rem]">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <svg viewBox="0 0 120 120" className="h-20 w-20 md:h-28 md:w-28" aria-hidden="true">
                <defs>
                  <radialGradient id="lost-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E8973B" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#E8973B" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="60" cy="60" r="55" fill="url(#lost-glow)" />
                <circle cx="60" cy="60" r="40" fill="none" stroke="#1C2B45" strokeWidth="2" />
                <circle cx="60" cy="60" r="38" fill="none" stroke="#E8973B" strokeWidth="0.5" opacity="0.3" strokeDasharray="4 4">
                  <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="20s" repeatCount="indefinite" />
                </circle>
                {/* Compass cross */}
                <line x1="60" y1="25" x2="60" y2="95" stroke="#E8973B" strokeWidth="0.5" opacity="0.3" />
                <line x1="25" y1="60" x2="95" y2="60" stroke="#E8973B" strokeWidth="0.5" opacity="0.3" />
                {/* Needle */}
                <line x1="60" y1="35" x2="60" y2="58" stroke="#E8973B" strokeWidth="2" strokeLinecap="round" />
                <circle cx="60" cy="60" r="3" fill="#E8973B" />
                {/* Pulsing dot */}
                <circle cx="60" cy="60" r="3" fill="#E8973B" opacity="0.6">
                  <animate attributeName="r" values="3;8;3" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
                </circle>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <h1 className="type-section text-paper">Page not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-paper-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back to exploring India&apos;s global rankings.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Go Home
        </Link>
        <Link href="/dashboard" className="btn-secondary">
          View Dashboard
        </Link>
      </div>

      {/* Decorative dots */}
      <div className="mt-12 flex items-center gap-2 opacity-30">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-saffron"
            style={{ opacity: 0.3 + i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
