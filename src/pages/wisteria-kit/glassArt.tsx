import { memo } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export type GlassTheme = 'garden' | 'nikah'

interface Palette {
  came: string
  gold: string
  goldDeep: string
  florets: string[]
  leaf: string[]
  vine: string
  wood: [string, string, string]
  woodLine: string
  woodHi: string
  grain: number
  glass: [string, string]
  blobs: string[]
  opening: [string, string]
  border: [string, string]
}

const PAL: Record<GlassTheme, Palette> = {
  garden: {
    came: '#6f604e',
    gold: '#c6a467',
    goldDeep: '#9c7a3f',
    florets: ['#ece4f4', '#d6c7ea', '#bea8dc', '#a68ccb', '#8d72b8'],
    leaf: ['#c3cfb1', '#a9ba95', '#8ea47c'],
    vine: '#8b7563',
    wood: ['#f5efe4', '#e9e0d0', '#f1e9dc'],
    woodLine: '#cbbda4',
    woodHi: '#fffbf3',
    grain: 0.14,
    glass: ['#fbf8f6', '#ebe2f1'],
    blobs: ['#e7d9f1', '#dde7d4', '#f4e6d6', '#e2d4ee'],
    opening: ['#fffdf9', '#efe6f2'],
    border: ['#f4efe8', '#e8e0ec'],
  },
  nikah: {
    came: '#b8954f',
    gold: '#d6b46c',
    goldDeep: '#8f6d2e',
    florets: ['#efe9f8', '#dcd2f0', '#c4b6e4', '#aa99d4', '#9180c2'],
    leaf: ['#5d9e83', '#468a6f', '#33735a'],
    vine: '#7a6544',
    wood: ['#4a342a', '#2e211b', '#3c2b22'],
    woodLine: '#1e1510',
    woodHi: '#6d4f3d',
    grain: 0.32,
    glass: ['#3f3477', '#1d173d'],
    blobs: ['#2c7a5f', '#5a479b', '#6b3f73', '#2f4f8f'],
    opening: ['#3a2c6b', '#1a1436'],
    border: ['#1f1b44', '#14112d'],
  },
}

function rng(seed: number) {
  let s = seed | 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** One hanging raceme built from overlapping glass florets, drawn tip-first so upper florets overlap. */
function Wisteria({ x, y, len, bend = 0, width = 15, seed, p, delay = 0 }: {
  x: number
  y: number
  len: number
  bend?: number
  width?: number
  seed: number
  p: Palette
  delay?: number
}) {
  const r = rng(seed)
  const n = Math.max(6, Math.round(len / 5.6))
  const items: ReactNode[] = []
  for (let i = n; i >= 0; i--) {
    const t = i / n
    const cx = x + bend * t * t
    const cy = y + len * t
    const w = width * 1.5 * (1 - t * 0.8)
    const count = t > 0.84 ? 1 : t > 0.42 ? 2 : 3
    for (let k = 0; k < count; k++) {
      const slot = count === 1 ? 0 : count === 2 ? (k === 0 ? -0.5 : 0.5) : k - 1
      const off = slot * w * (0.62 + r() * 0.2)
      const rx = 4.6 * (1 - t * 0.55) + r() * 0.8
      const ci = Math.min(p.florets.length - 1, Math.floor(t * 4 + r() * 1.1))
      const fx = cx + off + (r() - 0.5) * 1.4
      items.push(
        <ellipse
          key={`${i}-${k}`}
          cx={fx.toFixed(1)}
          cy={cy.toFixed(1)}
          rx={rx.toFixed(2)}
          ry={(rx * 0.74).toFixed(2)}
          transform={`rotate(${(off * 5).toFixed(1)} ${fx.toFixed(1)} ${cy.toFixed(1)})`}
          fill={p.florets[ci]}
        />,
      )
    }
  }
  return (
    <g className="wk-raceme" style={{ animationDelay: `${delay}s` } as CSSProperties} stroke={p.came} strokeWidth={0.5}>
      <path d={`M${x} ${y - 4} Q${x + bend * 0.3} ${y + len * 0.5} ${x + bend} ${y + len}`} fill="none" strokeWidth={0.7} />
      {items}
    </g>
  )
}

function Leaflets({ x, y, angle, len = 34, seed, p }: { x: number; y: number; angle: number; len?: number; seed: number; p: Palette }) {
  const r = rng(seed)
  const pairs = 4
  const leaves: ReactNode[] = []
  for (let i = 0; i < pairs; i++) {
    const d = (len / pairs) * (i + 0.6)
    const s = 1 - i * 0.12
    const fill = p.leaf[Math.floor(r() * p.leaf.length)]
    leaves.push(
      <ellipse key={`a${i}`} cx={d} cy={-4.5 * s} rx={5.5 * s} ry={2.4 * s} transform={`rotate(-28 ${d} ${-4.5 * s})`} fill={fill} />,
      <ellipse key={`b${i}`} cx={d} cy={4.5 * s} rx={5.5 * s} ry={2.4 * s} transform={`rotate(28 ${d} ${4.5 * s})`} fill={fill} />,
    )
  }
  leaves.push(<ellipse key="tip" cx={len + 3} cy={0} rx={5} ry={2.3} fill={p.leaf[1]} />)
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={p.came} strokeWidth={0.5}>
      <path d={`M0 0 H${len}`} stroke={p.vine} strokeWidth={0.9} />
      {leaves}
    </g>
  )
}

function Grain({ id, freq, seed, opacity }: { id: string; freq: string; seed: number; opacity: number }) {
  return (
    <filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={seed} />
      <feColorMatrix type="matrix" values={`0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.08  ${opacity * 2.4} 0 0 0 ${-opacity * 0.9}`} />
    </filter>
  )
}

function SoftBlobs({ id, p, spots }: { id: string; p: Palette; spots: Array<[number, number, number, number, number]> }) {
  return (
    <>
      <defs>
        {p.blobs.map((c, i) => (
          <radialGradient key={i} id={`${id}-b${i}`}>
            <stop offset="0%" stopColor={c} stopOpacity={0.95} />
            <stop offset="100%" stopColor={c} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>
      {spots.map(([cx, cy, rx, ry, c], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-b${c % p.blobs.length})`} />
      ))}
    </>
  )
}

function JaaliPattern({ id, p, size = 28 }: { id: string; p: Palette; size?: number }) {
  const h = size / 2
  const q = size / 4
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      <g fill="none" stroke={p.came} strokeWidth={1}>
        <rect x={q} y={q} width={h} height={h} />
        <rect x={q} y={q} width={h} height={h} transform={`rotate(45 ${h} ${h})`} />
        <path d={`M0 0 L${q} ${q} M${size} 0 L${size - q} ${q} M0 ${size} L${q} ${size - q} M${size} ${size} L${size - q} ${size - q}`} />
      </g>
    </pattern>
  )
}

const DOOR_PANEL = 'M34 540 V170 C34 112 68 86 100 62 C132 86 166 112 166 170 V540 Z'

/** Left door leaf, 200 x 800; the right leaf is the same drawing mirrored at the seam. */
export const DoorLeaf = memo(function DoorLeaf({ theme, side }: { theme: GlassTheme; side: 'l' | 'r' }) {
  const p = PAL[theme]
  const id = `wkd-${theme}-${side}`
  const nikah = theme === 'nikah'
  const seed = side === 'l' ? 11 : 29
  return (
    <svg
      className="wk-door-svg"
      viewBox="0 0 200 800"
      preserveAspectRatio="xMaxYMid slice"
      style={side === 'r' ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.wood[0]} />
          <stop offset="55%" stopColor={p.wood[1]} />
          <stop offset="100%" stopColor={p.wood[2]} />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx="50%" cy="28%" r="85%">
          <stop offset="0%" stopColor={p.glass[0]} />
          <stop offset="100%" stopColor={p.glass[1]} />
        </radialGradient>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0%" stopColor={p.goldDeep} />
          <stop offset="45%" stopColor={p.gold} />
          <stop offset="100%" stopColor={p.goldDeep} />
        </linearGradient>
        <Grain id={`${id}-grain`} freq="0.012 0.42" seed={seed} opacity={p.grain} />
        <clipPath id={`${id}-panel`}>
          <path d={DOOR_PANEL} />
        </clipPath>
        {nikah && <JaaliPattern id={`${id}-jaali`} p={p} size={26} />}
      </defs>

      <rect width="200" height="800" fill={`url(#${id}-wood)`} />
      <rect width="200" height="800" filter={`url(#${id}-grain)`} />

      <g fill="none" strokeLinecap="round">
        <rect x="9" y="9" width="182" height="782" stroke={p.woodLine} strokeWidth="1.4" />
        <rect x="11" y="11" width="178" height="778" stroke={p.woodHi} strokeWidth="0.8" />
        {Array.from({ length: 8 }, (_, i) => {
          const x = 16 + i * 22
          return <path key={i} d={`M${x} 46 Q${x + 11} 26 ${x + 22} 46`} stroke={p.woodLine} strokeWidth="1.1" />
        })}
        <path d="M16 50 H190" stroke={p.woodLine} strokeWidth="0.9" />
      </g>

      <g clipPath={`url(#${id}-panel)`}>
        <rect x="30" y="56" width="140" height="490" fill={`url(#${id}-glass)`} />
        <SoftBlobs
          id={id}
          p={p}
          spots={[
            [62, 210, 46, 70, 0],
            [140, 300, 52, 80, 1],
            [74, 420, 56, 66, 2],
            [134, 500, 48, 52, 3],
            [100, 130, 50, 50, 2],
          ]}
        />
        {nikah ? (
          <rect x="30" y="56" width="140" height="490" fill={`url(#${id}-jaali)`} opacity="0.85" />
        ) : (
          <g fill="none" stroke={p.came} strokeWidth="1.5" strokeLinecap="round">
            <path d="M30 236 Q96 206 170 248" />
            <path d="M30 334 Q88 356 170 318" />
            <path d="M30 432 Q108 412 170 452" />
            <path d="M30 506 Q92 520 170 496" />
            <path d="M78 140 Q66 300 84 545" />
            <path d="M124 116 Q138 330 118 545" />
            <path d="M84 300 Q102 290 122 302" />
            <path d="M80 470 Q100 482 120 466" />
          </g>
        )}
        <path d="M28 128 C64 104 108 140 172 112" fill="none" stroke={p.vine} strokeWidth="3" strokeLinecap="round" />
        <Leaflets x={46} y={118} angle={150} seed={seed + 1} p={p} />
        <Leaflets x={150} y={114} angle={20} seed={seed + 2} p={p} len={28} />
        <Leaflets x={104} y={128} angle={70} seed={seed + 3} p={p} len={24} />
        <Wisteria x={52} y={122} len={176} bend={6} seed={seed + 4} p={p} delay={0} />
        <Wisteria x={84} y={124} len={238} bend={-7} seed={seed + 5} p={p} delay={-1.6} width={17} />
        <Wisteria x={118} y={130} len={196} bend={5} seed={seed + 6} p={p} delay={-3.1} />
        <Wisteria x={150} y={116} len={142} bend={-4} seed={seed + 7} p={p} delay={-2.2} width={13} />
      </g>
      <path d={DOOR_PANEL} fill="none" stroke={p.woodLine} strokeWidth="7" />
      <path d={DOOR_PANEL} fill="none" stroke={p.gold} strokeWidth="2.2" />
      <path d={DOOR_PANEL} fill="none" stroke={p.woodHi} strokeWidth="0.6" transform="translate(0.8 0.8)" opacity="0.6" />

      <g>
        <rect x="34" y="584" width="132" height="176" fill="none" stroke={p.woodLine} strokeWidth="1.6" />
        <rect x="44" y="594" width="112" height="156" fill="none" stroke={p.woodHi} strokeWidth="1" />
        <rect x="46" y="596" width="108" height="152" fill="none" stroke={p.woodLine} strokeWidth="0.8" />
        {nikah ? (
          <g stroke={p.goldDeep} strokeWidth="1" fill={`url(#${id}-brass)`}>
            <rect x="80" y="652" width="40" height="40" />
            <rect x="80" y="652" width="40" height="40" transform="rotate(45 100 672)" />
            <circle cx="100" cy="672" r="8" fill={p.wood[1]} />
          </g>
        ) : (
          <g stroke={p.came} strokeWidth="0.7">
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse key={i} cx="100" cy="656" rx="5.5" ry="15" fill={p.florets[1 + (i % 2)]} transform={`rotate(${i * 45} 100 672)`} />
            ))}
            <circle cx="100" cy="672" r="5.5" fill={p.gold} />
          </g>
        )}
      </g>

      <rect x="192" y="0" width="8" height="800" fill={`url(#${id}-brass)`} />
      <rect x="0" y="0" width="5" height="800" fill="#000" opacity="0.12" />
    </svg>
  )
})

/** Roundel used for the door seal and the welcome monogram. */
export const GlassSeal = memo(function GlassSeal({ theme }: { theme: GlassTheme }) {
  const p = PAL[theme]
  const id = `wks-${theme}`
  return (
    <svg className="wk-seal-svg" viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-opal`} cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor={theme === 'nikah' ? '#f3eefb' : '#fffdfa'} />
          <stop offset="100%" stopColor={theme === 'nikah' ? '#cfc3ea' : '#eadff3'} />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.gold} />
          <stop offset="50%" stopColor={p.goldDeep} />
          <stop offset="100%" stopColor={p.gold} />
        </linearGradient>
      </defs>
      {theme === 'nikah' ? (
        <g stroke={p.came} strokeWidth="2.4" strokeLinejoin="round">
          <rect x="-72" y="-72" width="144" height="144" fill="#1f6b52" />
          <rect x="-72" y="-72" width="144" height="144" fill="#2b2160" transform="rotate(45)" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M0 -96 L14 -62 L-14 -62 Z" fill={i % 2 ? '#c4b6e4' : '#d6b46c'} transform={`rotate(${i * 45})`} />
          ))}
          <circle r="54" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="6" />
          <circle r="48" fill={`url(#${id}-opal)`} />
        </g>
      ) : (
        <g stroke={p.came} strokeWidth="1.6">
          <circle r="96" fill={`url(#${id}-gold)`} />
          <circle r="88" fill="#f4eee4" />
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx="0" cy="-66" rx="14" ry="22" fill={p.florets[1 + (i % 3)]} transform={`rotate(${i * 30})`} />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={`l${i}`} cx="0" cy="-80" rx="5" ry="9" fill={p.leaf[i % 2]} transform={`rotate(${i * 30 + 15})`} />
          ))}
          <circle r="47" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="5" />
          <circle r="43" fill={`url(#${id}-opal)`} />
        </g>
      )}
    </svg>
  )
})

const OPEN: Record<GlassTheme, string> = {
  garden:
    'M82 744 V302 C82 230 116 200 146 184 C154 160 176 136 200 122 C224 136 246 160 254 184 C284 200 318 230 318 302 V744 Z',
  nikah: 'M80 750 V292 C80 222 130 202 160 182 C184 164 196 142 200 108 C204 142 216 164 240 182 C270 202 320 222 320 292 V750 Z',
}

const LEFT_RACEMES: Array<[number, number, number, number, number]> = [
  [26, 74, 330, 6, 17],
  [58, 66, 268, -6, 16],
  [92, 60, 204, 5, 15],
  [126, 54, 142, -3, 13],
  [158, 50, 96, 3, 11],
]
const RIGHT_RACEMES: Array<[number, number, number, number, number]> = [
  [374, 62, 312, -7, 17],
  [342, 56, 252, 5, 16],
  [308, 52, 218, -4, 15],
  [274, 48, 150, 3, 13],
  [242, 46, 88, -2, 11],
]

/** Full-bleed lit window for the hero, 400 x 800, with a calm opening for the names. */
export const GlassWindow = memo(function GlassWindow({ theme, className }: { theme: GlassTheme; className?: string }) {
  const p = PAL[theme]
  const id = `wkw-${theme}`
  const nikah = theme === 'nikah'
  const open = OPEN[theme]
  return (
    <svg className={className} viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-border`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.border[0]} />
          <stop offset="100%" stopColor={p.border[1]} />
        </linearGradient>
        <radialGradient id={`${id}-open`} cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor={p.opening[0]} />
          <stop offset="100%" stopColor={p.opening[1]} />
        </radialGradient>
        <clipPath id={`${id}-band`}>
          <path d={`M0 0 H400 V800 H0 Z ${open}`} clipRule="evenodd" />
        </clipPath>
        <clipPath id={`${id}-in`}>
          <path d={open} />
        </clipPath>
        <Grain id={`${id}-grain`} freq="0.8" seed={5} opacity={nikah ? 0.18 : 0.1} />
        {nikah && <JaaliPattern id={`${id}-jaali`} p={p} size={32} />}
        {nikah && (
          <filter id={`${id}-moon`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        )}
      </defs>

      <g clipPath={`url(#${id}-band)`}>
        <rect width="400" height="800" fill={`url(#${id}-border)`} />
        <SoftBlobs
          id={id}
          p={p}
          spots={[
            [40, 200, 70, 120, 0],
            [360, 260, 70, 130, 1],
            [30, 520, 70, 120, 2],
            [370, 560, 70, 120, 3],
            [200, 60, 130, 60, 1],
            [60, 740, 80, 60, 1],
            [340, 760, 80, 60, 0],
          ]}
        />
        {nikah ? (
          <rect width="400" height="800" fill={`url(#${id}-jaali)`} opacity="0.8" />
        ) : (
          <g fill="none" stroke={p.came} strokeWidth="1.5" strokeLinecap="round">
            {[18, 46, 354, 382].map((x, i) => (
              <path key={x} d={`M${x} 0 Q${x + (i % 2 ? 6 : -6)} 400 ${x} 800`} />
            ))}
            {Array.from({ length: 17 }, (_, i) => {
              const y = 40 + i * 46
              return <path key={i} d={`M0 ${y} Q100 ${y + (i % 2 ? 10 : -10)} 200 ${y} T400 ${y}`} />
            })}
            {Array.from({ length: 9 }, (_, i) => {
              const a = (-80 + i * 20) * (Math.PI / 180)
              return <path key={`r${i}`} d={`M200 122 L${(200 + Math.sin(a) * 260).toFixed(1)} ${(122 - Math.cos(a) * 260).toFixed(1)}`} />
            })}
          </g>
        )}
        {!nikah &&
          [
            [44, 708, 'j'],
            [70, 748, 'm'],
            [30, 760, 'j'],
            [358, 700, 'm'],
            [332, 750, 'j'],
            [372, 752, 'j'],
          ].map(([x, y, k], i) =>
            k === 'j' ? (
              <g key={i} transform={`translate(${x} ${y})`} stroke={p.came} strokeWidth="0.6">
                {Array.from({ length: 5 }, (_, j) => (
                  <ellipse key={j} cx="0" cy="-6" rx="3.2" ry="6" fill="#fffdf6" transform={`rotate(${j * 72})`} />
                ))}
                <circle r="2" fill="#e8c46d" />
              </g>
            ) : (
              <g key={i} transform={`translate(${x} ${y})`} stroke={p.came} strokeWidth="0.6">
                <circle r="10" fill="#e9a04a" />
                <circle r="6.5" fill="#f0b45a" />
                <circle r="3" fill="#d98a33" />
              </g>
            ),
          )}
      </g>

      <g clipPath={`url(#${id}-in)`}>
        <rect width="400" height="800" fill={`url(#${id}-open)`} />
        <ellipse cx="200" cy="300" rx="120" ry="200" fill={nikah ? '#4b3a86' : '#ffffff'} opacity={nikah ? 0.35 : 0.5} />
        {nikah && (
          <g>
            <path d="M212 206 A26 26 0 1 0 216 254 A20 20 0 1 1 212 206 Z" fill="#cfc4f0" filter={`url(#${id}-moon)`} opacity="0.8" />
            <path d="M212 206 A26 26 0 1 0 216 254 A20 20 0 1 1 212 206 Z" fill="#f4f0fb" stroke={p.came} strokeWidth="0.8" />
          </g>
        )}
      </g>

      <rect width="400" height="800" filter={`url(#${id}-grain)`} />

      <path d={open} fill="none" stroke={nikah ? '#0f0c24' : p.woodLine} strokeWidth="9" />
      <path d={open} fill="none" stroke={p.gold} strokeWidth="4" />
      <path d={open} fill="none" stroke={p.came} strokeWidth="1" transform="translate(0 0)" />

      <path
        d="M-12 58 C56 30 118 82 200 50 C282 18 344 76 412 44"
        fill="none"
        stroke={p.vine}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M-12 58 C56 30 118 82 200 50 C282 18 344 76 412 44" fill="none" stroke={p.came} strokeWidth="0.8" />
      <Leaflets x={20} y={48} angle={-160} seed={3} p={p} len={40} />
      <Leaflets x={110} y={62} angle={-30} seed={4} p={p} len={36} />
      <Leaflets x={200} y={50} angle={-80} seed={5} p={p} len={30} />
      <Leaflets x={290} y={36} angle={-150} seed={6} p={p} len={36} />
      <Leaflets x={384} y={48} angle={-20} seed={7} p={p} len={40} />
      {LEFT_RACEMES.map(([x, y, len, bend, w], i) => (
        <Wisteria key={`l${i}`} x={x} y={y} len={len} bend={bend} width={w} seed={100 + i} p={p} delay={-i * 1.3} />
      ))}
      {RIGHT_RACEMES.map(([x, y, len, bend, w], i) => (
        <Wisteria key={`r${i}`} x={x} y={y} len={len} bend={bend} width={w} seed={200 + i} p={p} delay={-i * 1.1 - 0.6} />
      ))}
      <rect x="0" y="776" width="400" height="24" fill={nikah ? '#0f0c24' : p.wood[1]} />
      <path d="M0 776 H400" stroke={p.gold} strokeWidth="2" />
    </svg>
  )
})
