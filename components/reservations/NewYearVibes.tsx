'use client'

import { useEffect, useState } from 'react'

/** Santa look runs from 20 December through 31 December, local device date. */
export function isNewYearSeason(now = new Date()): boolean {
  return now.getMonth() === 11 && now.getDate() >= 20
}

export function useNewYearSeason(): boolean {
  const [active, setActive] = useState(false)

  useEffect(() => {
    setActive(isNewYearSeason())
  }, [])

  return active
}

function ChristmasTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
      <polygon points="32,4 50,28 14,28" fill="#166534" />
      <polygon points="32,18 54,44 10,44" fill="#15803d" />
      <polygon points="32,34 58,62 6,62" fill="#16a34a" />
      <rect x="27" y="62" width="10" height="12" rx="1.5" fill="#92400e" />
      <circle cx="32" cy="8" r="3.2" fill="#fbbf24" />
      <circle cx="24" cy="30" r="2.2" fill="#f43f5e" />
      <circle cx="40" cy="36" r="2.2" fill="#fbbf24" />
      <circle cx="28" cy="48" r="2.2" fill="#38bdf8" />
      <circle cx="42" cy="52" r="2.2" fill="#f43f5e" />
    </svg>
  )
}

function Santa({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 80" className={className} aria-hidden="true">
      <path d="M18 46c0-12 8-20 18-20s18 8 18 20v18H18V46z" fill="#dc2626" />
      <rect x="16" y="58" width="40" height="8" rx="3" fill="#111827" />
      <circle cx="36" cy="62" r="3.2" fill="#fbbf24" />
      <circle cx="36" cy="34" r="14" fill="#fde7d2" />
      <path d="M22 36c2 10 8 16 14 16s12-6 14-16c-4 3-9 4-14 4s-10-1-14-4z" fill="#f8fafc" />
      <circle cx="31" cy="32" r="1.6" fill="#1f2937" />
      <circle cx="41" cy="32" r="1.6" fill="#1f2937" />
      <path d="M20 28c2-14 12-20 22-16 6 2 10 8 12 14-8-2-16-1-22 2-4 2-8 2-12 0z" fill="#dc2626" />
      <circle cx="54" cy="16" r="5" fill="#f8fafc" />
      <path d="M18 30h36" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

const snow = [
  { left: '4%', delay: '0s', duration: '9s', size: 3 },
  { left: '11%', delay: '1.4s', duration: '11s', size: 2 },
  { left: '18%', delay: '0.6s', duration: '8s', size: 4 },
  { left: '27%', delay: '2.2s', duration: '10s', size: 2 },
  { left: '36%', delay: '0.3s', duration: '12s', size: 3 },
  { left: '45%', delay: '1.8s', duration: '9s', size: 2 },
  { left: '54%', delay: '0.9s', duration: '11s', size: 3 },
  { left: '63%', delay: '2.6s', duration: '8.5s', size: 2 },
  { left: '72%', delay: '0.2s', duration: '10.5s', size: 4 },
  { left: '81%', delay: '1.1s', duration: '9.5s', size: 2 },
  { left: '89%', delay: '2s', duration: '8s', size: 3 },
  { left: '96%', delay: '0.7s', duration: '11.5s', size: 2 },
]

const fallers = [
  { kind: 'tree' as const, left: '8%', delay: '0s', duration: '14s' },
  { kind: 'santa' as const, left: '22%', delay: '3s', duration: '16s' },
  { kind: 'text' as const, left: '38%', delay: '1.2s', duration: '13s' },
  { kind: 'tree' as const, left: '55%', delay: '5s', duration: '15s' },
  { kind: 'santa' as const, left: '70%', delay: '2.2s', duration: '17s' },
  { kind: 'text' as const, left: '84%', delay: '4.4s', duration: '14s' },
  { kind: 'tree' as const, left: '93%', delay: '7s', duration: '16s' },
]

export function NewYearFall() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      <p className="ny-greeting absolute left-1/2 top-3 -translate-x-1/2 text-sm font-bold text-red-700 drop-shadow-sm">
        سنة سعيدة
      </p>
      {snow.map((flake) => (
        <span
          key={`snow-${flake.left}`}
          className="ny-fall absolute top-[-12px] rounded-full bg-white/80 shadow-[0_0_4px_rgba(148,163,184,0.8)]"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
      {fallers.map((item) => (
        <span
          key={`${item.kind}-${item.left}`}
          className="ny-fall absolute top-[-48px]"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.kind === 'tree' && <ChristmasTree className="h-8 w-7" />}
          {item.kind === 'santa' && <Santa className="h-8 w-7" />}
          {item.kind === 'text' && (
            <span className="whitespace-nowrap text-xs font-bold text-red-700/90">سنة سعيدة</span>
          )}
        </span>
      ))}
      <style>{`
        .ny-fall {
          animation-name: ny-drop;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes ny-drop {
          from { transform: translateY(-12px); opacity: 0; }
          8% { opacity: 0.95; }
          to { transform: translateY(110vh); opacity: 0.15; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ny-fall { animation: none; opacity: 0.8; top: 18px; }
        }
      `}</style>
    </div>
  )
}
