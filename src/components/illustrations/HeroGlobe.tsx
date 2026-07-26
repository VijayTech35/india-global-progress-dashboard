"use client";

import { useReducedMotion } from "framer-motion";
import { useRef, useCallback } from "react";

export function HeroGlobe() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    containerRef.current.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  }, [prefersReducedMotion]);

  const handleMouseLeave = useCallback(() => {
    if (!containerRef.current) return;
    containerRef.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
  }, []);

  return (
    <div
      className="relative h-[380px] w-[380px] md:h-[500px] md:w-[500px] lg:h-[560px] lg:w-[560px]"
      style={!prefersReducedMotion ? {
        animation: "globe-rotate 12s ease-in-out infinite",
      } : undefined}
    >
      {/* Soft outer glow behind globe */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/[0.10] blur-[100px]" />
        <div className="absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/[0.06] blur-[80px]" />
      </div>

      <div
        ref={containerRef}
        className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
      {/* Ambient glow behind globe */}
      <div className="absolute inset-0 scale-150" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/[0.08] blur-[80px]" />
        <div className="absolute left-1/3 top-1/3 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/[0.06] blur-[60px]" />
      </div>

      <svg
        viewBox="0 0 500 500"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="globe-grad" cx="40%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#1C2B45" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#121B2E" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0B1120" stopOpacity="1" />
          </radialGradient>

          <radialGradient id="india-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8973B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#E8973B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="meridian-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8973B" stopOpacity="0" />
            <stop offset="30%" stopColor="#E8973B" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#2FA88A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#2FA88A" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grid-fade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F1E8" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#F5F1E8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F5F1E8" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="orbit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8973B" stopOpacity="0" />
            <stop offset="50%" stopColor="#E8973B" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#E8973B" stopOpacity="0" />
          </linearGradient>

          <filter id="glow-saffron">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glow-emerald">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glow-soft">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="globe-reflection" x1="30%" y1="0%" x2="70%" y2="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <clipPath id="globe-clip">
            <circle cx="250" cy="250" r="160" />
          </clipPath>
        </defs>

        {/* Outer glow ring — soft pulsing */}
        {!prefersReducedMotion && (
          <circle cx="250" cy="250" r="172" fill="none" stroke="#E8973B" strokeWidth="1.5" opacity="0.12" filter="url(#glow-soft)">
            <animate attributeName="opacity" values="0.08;0.18;0.08" dur="4s" repeatCount="indefinite" />
            <animate attributeName="r" values="172;176;172" dur="4s" repeatCount="indefinite" />
          </circle>
        )}

        {/* Globe body */}
        <circle cx="250" cy="250" r="160" fill="url(#globe-grad)" stroke="#1C2B45" strokeWidth="1" />

        {/* Rotating globe content */}
        <g
          clipPath="url(#globe-clip)"
          style={!prefersReducedMotion ? {
            transformOrigin: "250px 250px",
            animation: "globe-spin 20s linear infinite",
          } : undefined}
        >
          {/* Latitude lines */}
          <g opacity="0.5">
            {[-120, -80, -40, 0, 40, 80, 120].map((offset) => {
              const y = 250 + offset;
              const dx = Math.sqrt(Math.max(0, 160 * 160 - offset * offset));
              return (
                <line
                  key={`lat-${offset}`}
                  x1={250 - dx}
                  y1={y}
                  x2={250 + dx}
                  y2={y}
                  stroke="url(#grid-fade)"
                  strokeWidth="0.5"
                />
              );
            })}

            {/* Longitude lines (ellipses) */}
            {[-60, -30, 0, 30, 60].map((offset) => (
              <ellipse
                key={`lon-${offset}`}
                cx={250 + offset * 0.8}
                cy={250}
                rx={Math.abs(160 - Math.abs(offset) * 0.5)}
                ry={160}
                fill="none"
                stroke="url(#grid-fade)"
                strokeWidth="0.5"
              />
            ))}
          </g>

          {/* India highlight area */}
          <g>
            <circle cx="295" cy="220" r="35" fill="url(#india-glow)" />
            <path
              d="M285,200 Q290,195 295,198 L305,205 Q310,210 308,218 L302,230 Q298,238 290,240 L285,235 Q280,228 278,220 Z"
              fill="#E8973B"
              fillOpacity="0.6"
              stroke="#E8973B"
              strokeWidth="1"
              filter="url(#glow-saffron)"
            />
            {/* India pulsing marker */}
            <circle cx="293" cy="218" r="3" fill="#E8973B" filter="url(#glow-saffron)">
              {!prefersReducedMotion && (
                <animate attributeName="r" values="3;4.5;3" dur="2s" repeatCount="indefinite" />
              )}
            </circle>
          </g>

          {/* Pulsing markers for other cities */}
          {!prefersReducedMotion && (
            <g>
              {[
                { cx: 200, cy: 260, color: "#2FA88A" },
                { cx: 340, cy: 200, color: "#E8973B" },
                { cx: 180, cy: 190, color: "#7C9BF2" },
                { cx: 310, cy: 290, color: "#2FA88A" },
              ].map((m, i) => (
                <circle key={`marker-${i}`} cx={m.cx} cy={m.cy} r="1.5" fill={m.color} opacity="0.7">
                  <animate attributeName="opacity" values="0.3;0.9;0.3" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
                  <animate attributeName="r" values="1.5;2.5;1.5" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
                </circle>
              ))}
            </g>
          )}

          {/* Meridian lines */}
          <g>
            <path
              d="M90,250 Q170,230 250,250 T410,250"
              fill="none"
              stroke="url(#meridian-line)"
              strokeWidth="1.5"
              opacity="0.6"
            >
              {!prefersReducedMotion && (
                <animate attributeName="d" values="M90,250 Q170,230 250,250 T410,250;M90,250 Q170,270 250,250 T410,250;M90,250 Q170,230 250,250 T410,250" dur="8s" repeatCount="indefinite" />
              )}
            </path>
            <path
              d="M90,270 Q170,250 250,270 T410,270"
              fill="none"
              stroke="url(#meridian-line)"
              strokeWidth="0.8"
              opacity="0.3"
            >
              {!prefersReducedMotion && (
                <animate attributeName="d" values="M90,270 Q170,250 250,270 T410,270;M90,270 Q170,290 250,270 T410,270;M90,270 Q170,250 250,270 T410,270" dur="10s" repeatCount="indefinite" />
              )}
            </path>
          </g>
        </g>

        {/* Orbit ring 1 */}
        <ellipse
          cx="250"
          cy="250"
          rx="195"
          ry="60"
          fill="none"
          stroke="url(#orbit-grad)"
          strokeWidth="0.8"
          transform="rotate(-15 250 250)"
          style={!prefersReducedMotion ? { animation: "globe-spin 30s linear infinite", transformOrigin: "250px 250px" } : undefined}
        />

        {/* Orbit ring 2 */}
        <ellipse
          cx="250"
          cy="250"
          rx="210"
          ry="45"
          fill="none"
          stroke="url(#orbit-grad)"
          strokeWidth="0.5"
          transform="rotate(25 250 250)"
          opacity="0.5"
          style={!prefersReducedMotion ? { animation: "globe-spin 40s linear infinite reverse", transformOrigin: "250px 250px" } : undefined}
        />

        {/* Data points on orbits — orbiting satellites */}
        {!prefersReducedMotion && (
          <>
            <circle r="3" fill="#E8973B" filter="url(#glow-saffron)">
              <animateMotion
                dur="12s"
                repeatCount="indefinite"
                path="M55,0 A195,60 -15 1 1 -55,0 A195,60 -15 1 1 55,0"
              >
                <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
              </animateMotion>
              <animateTransform
                attributeName="transform"
                type="translate"
                values="250,250"
                dur="0.001s"
                fill="freeze"
              />
            </circle>

            <circle r="2.5" fill="#2FA88A" filter="url(#glow-emerald)">
              <animateMotion
                dur="16s"
                repeatCount="indefinite"
                path="M-40,0 A210,45 25 1 0 40,0 A210,45 25 1 0 -40,0"
              >
                <animate attributeName="opacity" values="0.3;0.9;0.3" dur="4s" repeatCount="indefinite" />
              </animateMotion>
              <animateTransform
                attributeName="transform"
                type="translate"
                values="250,250"
                dur="0.001s"
                fill="freeze"
              />
            </circle>

            <circle r="1.5" fill="#F5F1E8" opacity="0.5">
              <animateMotion
                dur="20s"
                repeatCount="indefinite"
                path="M65,0 A195,60 -15 1 0 -65,0 A195,60 -15 1 0 65,0"
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="250,250"
                dur="0.001s"
                fill="freeze"
              />
            </circle>

            {/* Extra floating particles around globe */}
            {[
              { cx: 100, cy: 130, r: 1.2, dur: "6s", delay: "0s", color: "#E8973B" },
              { cx: 400, cy: 150, r: 1, dur: "7s", delay: "1s", color: "#2FA88A" },
              { cx: 150, cy: 370, r: 1.3, dur: "5.5s", delay: "0.5s", color: "#E8973B" },
              { cx: 370, cy: 360, r: 0.9, dur: "6.5s", delay: "1.5s", color: "#7C9BF2" },
              { cx: 420, cy: 260, r: 1.1, dur: "7.5s", delay: "2s", color: "#2FA88A" },
              { cx: 80, cy: 250, r: 0.8, dur: "5s", delay: "0.8s", color: "#E8973B" },
              { cx: 250, cy: 80, r: 1.4, dur: "8s", delay: "0.3s", color: "#2FA88A" },
              { cx: 250, cy: 420, r: 1, dur: "6s", delay: "2.5s", color: "#E8973B" },
              { cx: 130, cy: 200, r: 0.7, dur: "5.8s", delay: "1.2s", color: "#7C9BF2" },
              { cx: 380, cy: 220, r: 1.1, dur: "7.2s", delay: "0.7s", color: "#2FA88A" },
              { cx: 320, cy: 100, r: 0.9, dur: "6.8s", delay: "1.8s", color: "#E8973B" },
              { cx: 170, cy: 310, r: 1.2, dur: "5.2s", delay: "0.2s", color: "#2FA88A" },
              { cx: 440, cy: 300, r: 0.8, dur: "7.8s", delay: "2.2s", color: "#E8973B" },
            ].map((p, i) => (
              <circle
                key={`fp-${i}`}
                cx={p.cx}
                cy={p.cy}
                r={p.r}
                fill={p.color}
                opacity="0.5"
              >
                <animate
                  attributeName="opacity"
                  values="0;0.7;0"
                  dur={p.dur}
                  begin={p.delay}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="cy"
                  values={`${p.cy};${p.cy - 12};${p.cy}`}
                  dur={p.dur}
                  begin={p.delay}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </>
        )}

        {/* Globe rim highlight */}
        <circle
          cx="250"
          cy="250"
          r="160"
          fill="none"
          stroke="#F5F1E8"
          strokeWidth="0.5"
          opacity="0.1"
        />

        {/* Inner rim glow */}
        <circle
          cx="250"
          cy="250"
          r="158"
          fill="none"
          stroke="#E8973B"
          strokeWidth="1"
          opacity="0.15"
        />

        {/* Glass reflection highlight */}
        <ellipse
          cx="220"
          cy="195"
          rx="70"
          ry="50"
          fill="url(#globe-reflection)"
          clipPath="url(#globe-clip)"
        />
      </svg>

      {/* Rank badge floating */}
      <div className="absolute right-4 top-1/4 md:right-8">
        <div className="glass-card-hover rounded-xl border border-horizon/60 bg-panel/90 px-3 py-2 shadow-xl shadow-ink/50 backdrop-blur-sm">
          <p className="text-[10px] text-paper-muted">Overall Rank</p>
          <p className="font-heading text-lg font-bold text-saffron">#134</p>
        </div>
      </div>

      {/* Score badge floating */}
      <div className="absolute bottom-12 left-2 md:left-6">
        <div className="glass-card-hover rounded-xl border border-horizon/60 bg-panel/90 px-3 py-2 shadow-xl shadow-ink/50 backdrop-blur-sm">
          <p className="text-[10px] text-paper-muted">HDI Score</p>
          <p className="font-data text-lg font-bold text-emerald">0.644</p>
        </div>
      </div>
      </div>
    </div>
  );
}
