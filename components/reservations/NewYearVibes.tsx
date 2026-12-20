'use client'

import { useEffect, useState } from 'react'

/** Festive reservations look runs from 20 December through 7 January, local device date. */
export function isNewYearSeason(now = new Date()): boolean {
  const month = now.getMonth()
  const day = now.getDate()
  return (month === 11 && day >= 20) || (month === 0 && day <= 7)
}

export function useNewYearSeason(): boolean {
  const [active, setActive] = useState(false)

  useEffect(() => {
    setActive(isNewYearSeason())
  }, [])

  return active
}

function ChristmasTree() {
  return (
    <svg viewBox="0 0 64 80" className="h-16 w-14 shrink-0" aria-hidden="true">
      <polygon points="32,4 50,28 14,28" fill="#166534" />
      <polygon points="32,18 54,44 10,44" fill="#15803d" />
      <polygon points="32,34 58,62 6,62" fill="#16a34a" />
      <rect x="27" y="62" width="10" height="12" rx="1.5" fill="#92400e" />
      <circle cx="32" cy="8" r="3.2" fill="#fbbf24" />
      <circle cx="24" cy="30" r="2.2" fill="#f43f5e" />
      <circle cx="40" cy="36" r="2.2" fill="#fbbf24" />
      <circle cx="28" cy="48" r="2.2" fill="#38bdf8" />
      <circle cx="42" cy="52" r="2.2" fill="#f43f5e" />
      <circle cx="22" cy="56" r="2" fill="#fbbf24" />
    </svg>
  )
}

function Santa() {
  return (
    <svg viewBox="0 0 72 80" className="h-16 w-14 shrink-0" aria-hidden="true">
      <ellipse cx="36" cy="74" rx="18" ry="4" fill="#fecdd3" opacity="0.7" />
      <path d="M18 46c0-12 8-20 18-20s18 8 18 20v18H18V46z" fill="#dc2626" />
      <rect x="16" y="58" width="40" height="8" rx="3" fill="#111827" />
      <circle cx="36" cy="62" r="3.2" fill="#fbbf24" />
      <circle cx="36" cy="34" r="14" fill="#fde7d2" />
      <path d="M22 36c2 10 8 16 14 16s12-6 14-16c-4 3-9 4-14 4s-10-1-14-4z" fill="#f8fafc" />
      <circle cx="31" cy="32" r="1.6" fill="#1f2937" />
      <circle cx="41" cy="32" r="1.6" fill="#1f2937" />
      <path d="M33 38c2 2 4 2 6 0" stroke="#b45309" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M20 28c2-14 12-20 22-16 6 2 10 8 12 14-8-2-16-1-22 2-4 2-8 2-12 0z" fill="#dc2626" />
      <circle cx="54" cy="16" r="5" fill="#f8fafc" />
      <path d="M18 30h36" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

const flakes = [
  { left: '6%', delay: '0s', duration: '7s', size: 6 },
  { left: '14%', delay: '1.2s', duration: '8s', size: 4 },
  { left: '23%', delay: '0.4s', duration: '6.5s', size: 5 },
  { left: '34%', delay: '2s', duration: '7.5s', size: 3 },
  { left: '46%', delay: '0.8s', duration: '8.5s', size: 6 },
  { left: '57%', delay: '1.6s', duration: '7s', size: 4 },
  { left: '68%', delay: '0.2s', duration: '6.8s', size: 5 },
  { left: '79%', delay: '1.1s', duration: '8.2s', size: 3 },
  { left: '88%', delay: '2.4s', duration: '7.4s', size: 5 },
  { left: '95%', delay: '0.6s', duration: '6.6s', size: 4 },
]

export function NewYearBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-200/80 bg-white/85 px-4 py-3 shadow-sm dark:border-amber-800/60 dark:bg-slate-900/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 overflow-hidden" aria-hidden="true">
        {flakes.map((flake) => (
          <span
            key={flake.left}
            className="ny-snow absolute top-[-8px] rounded-full bg-slate-300/90"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}
      </div>
      <div className="relative flex items-center justify-between gap-3">
        <ChristmasTree />
        <div className="text-center">
          <p className="text-lg font-bold text-emerald-800 dark:text-emerald-300">سنة سعيدة</p>
          <p className="text-sm text-emerald-700/80 dark:text-emerald-200/80">كل عام وأنتم بخير</p>
        </div>
        <Santa />
      </div>
      <style>{`
        .ny-snow {
          animation-name: ny-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes ny-fall {
          from { transform: translateY(-8px); opacity: 0; }
          20% { opacity: 0.9; }
          to { transform: translateY(64px); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ny-snow { animation: none; opacity: 0.55; top: 10px; }
        }
      `}</style>
    </div>
  )
}
