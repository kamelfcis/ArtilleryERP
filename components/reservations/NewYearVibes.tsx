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

type FallKind = 'tree' | 'santa' | 'text'

interface FallItem {
  id: string
  kind: FallKind | 'snow'
  left: number
  delay: number
  duration: number
  size: number
  opacity: number
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function buildFallItems(): FallItem[] {
  const items: FallItem[] = []
  for (let i = 0; i < 28; i += 1) {
    items.push({
      id: `snow-${i}`,
      kind: 'snow',
      left: randomBetween(1, 98),
      delay: randomBetween(0, 8),
      duration: randomBetween(8, 14),
      size: randomBetween(2, 4.5),
      opacity: randomBetween(0.35, 0.6),
    })
  }
  const kinds: FallKind[] = ['tree', 'santa', 'text']
  for (let i = 0; i < 18; i += 1) {
    items.push({
      id: `fall-${i}`,
      kind: kinds[i % kinds.length],
      left: randomBetween(2, 94),
      delay: randomBetween(0, 10),
      duration: randomBetween(12, 20),
      size: randomBetween(18, 28),
      opacity: randomBetween(0.22, 0.38),
    })
  }
  return items
}

export function NewYearFall() {
  const [items, setItems] = useState<FallItem[]>([])

  useEffect(() => {
    setItems(buildFallItems())
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      <p className="absolute left-1/2 top-3 -translate-x-1/2 text-xs font-semibold text-red-700/50">
        سنة سعيدة
      </p>
      {items.map((item) => (
        <span
          key={item.id}
          className="ny-fall absolute top-[-48px]"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            opacity: item.opacity,
            width: item.kind === 'snow' ? undefined : item.size,
          }}
        >
          {item.kind === 'snow' && (
            <span
              className="block rounded-full bg-white shadow-[0_0_4px_rgba(148,163,184,0.7)]"
              style={{ width: item.size, height: item.size }}
            />
          )}
          {item.kind === 'tree' && <ChristmasTree className="block" />}
          {item.kind === 'santa' && <Santa className="block" />}
          {item.kind === 'text' && (
            <span className="whitespace-nowrap text-[11px] font-semibold text-red-700">سنة سعيدة</span>
          )}
        </span>
      ))}
      <style>{`
        .ny-fall svg { width: 100%; height: auto; }
        .ny-fall {
          animation-name: ny-drop;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes ny-drop {
          from { transform: translate3d(0, -12px, 0); }
          to { transform: translate3d(12px, 110vh, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ny-fall { animation: none; top: 16px; }
        }
      `}</style>
    </div>
  )
}

export function CalendarNewYearFrame() {
  const lights = Array.from({ length: 18 }, (_, index) => index)
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl" aria-hidden="true">
      <div className="absolute inset-x-3 top-1 flex justify-between">
        {lights.map((light) => (
          <span
            key={light}
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: light % 3 === 0 ? '#dc2626' : light % 3 === 1 ? '#16a34a' : '#fbbf24',
              opacity: 0.7,
            }}
          />
        ))}
      </div>
      <ChristmasTree className="absolute bottom-2 left-2 h-8 w-7 opacity-30" />
      <Santa className="absolute bottom-2 right-2 h-8 w-7 opacity-30" />
      <div className="absolute inset-0 rounded-xl ring-1 ring-red-300/40" />
    </div>
  )
}
