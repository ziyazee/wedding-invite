/* Sage Garden Nikah — shared ornament geometry: shamsa star rosettes, the Arabic block and pill icons.
   Pure SVG. Sacred text never passes through here as decoration; <Arabic> only sets it, whole. */

import type { ReactNode } from 'react'

/** Closed path for an n-fold star polygon (alternating outer/inner radius). */
export function starPath(n: number, outer: number, inner: number, cx: number, cy: number): string {
  let d = ''
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (Math.PI * i) / n - Math.PI / 2
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)} `
  }
  return `${d}Z`
}

/** Khatam: the eight-point star made of two overlapping squares. */
export function khatamPath(r: number, cx: number, cy: number): string {
  return starPath(8, r, r * 0.765, cx, cy)
}

interface ShamsaProps {
  size: number
  points?: 8 | 12 | 16
  className?: string
  /** Draw-on strokes (pathLength=1) instead of filled stone. */
  drawn?: boolean
  children?: ReactNode
}

/** A shamsa rosette: outer star, jadwal ring, inner khatam. Children render centred on top. */
export function Shamsa({ size, points = 12, className = '', drawn = false, children }: ShamsaProps) {
  const c = 50
  const outer = starPath(points, 48, points === 8 ? 37 : 40, c, c)
  const cls = drawn ? 'sgn-draw' : undefined
  return (
    <span className={`sgn-shamsa ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path className={cls ?? 'sgn-shamsa__stone'} pathLength={drawn ? 1 : undefined} d={outer} />
        <circle className={cls ?? 'sgn-shamsa__ring'} pathLength={drawn ? 1 : undefined} cx={c} cy={c} r={34} />
        <circle className={drawn ? 'sgn-draw sgn-draw--fine' : 'sgn-shamsa__ring sgn-shamsa__ring--fine'} pathLength={drawn ? 1 : undefined} cx={c} cy={c} r={30.5} />
        {children ? null : <path className={cls ?? 'sgn-shamsa__inlay'} pathLength={drawn ? 1 : undefined} d={khatamPath(16, c, c)} />}
      </svg>
      {children ? <span className="sgn-shamsa__face">{children}</span> : null}
    </span>
  )
}

/** Arabic block: RTL, Amiri, whole. Never split into spans. */
export function Arabic({ text, className = '', as: Tag = 'p' }: { text: string; className?: string; as?: 'p' | 'h2' }) {
  return (
    <Tag className={`sgn-arabic ${className}`} dir="rtl" lang="ar">
      {text}
    </Tag>
  )
}

export const PillIcon = {
  pin: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" />
      <circle cx="8" cy="6" r="1.6" />
    </svg>
  ),
  cal: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="1" />
      <path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" />
    </svg>
  ),
  down: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" />
    </svg>
  ),
  route: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1.5 L14.5 8 L8 14.5 L1.5 8Z" />
      <path d="M6 9.5 V7.5 H10 M8.6 6 L10 7.5 L8.6 9" />
    </svg>
  ),
}
