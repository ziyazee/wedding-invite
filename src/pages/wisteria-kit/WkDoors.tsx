import { DoorLeaf, GlassSeal } from './glassArt'
import type { GlassTheme } from './glassArt'

interface WkDoorsProps {
  theme: GlassTheme
  monoA: string
  monoB: string
  opened: boolean
  onOpen: () => void
  ariaLabel: string
  hint: string
  soundHint?: string
}

export default function WkDoors({ theme, monoA, monoB, opened, onOpen, ariaLabel, hint, soundHint }: WkDoorsProps) {
  return (
    <div
      className={`wk-doors${opened ? ' is-open' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      onClick={onOpen}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
    >
      <div className="wk-doors-veil" aria-hidden="true" />
      <div className="wk-doors-stage" aria-hidden="true">
        <div className="wk-doors-glow" />
        <div className="wk-door wk-door-l">
          <DoorLeaf theme={theme} side="l" />
          <i className="wk-door-shade" />
        </div>
        <div className="wk-door wk-door-r">
          <DoorLeaf theme={theme} side="r" />
          <i className="wk-door-shade" />
        </div>
        <div className="wk-seal">
          <span className="wk-seal-ring" />
          <span className="wk-seal-ring wk-seal-ring-2" />
          <span className="wk-seal-art">
            <GlassSeal theme={theme} />
          </span>
          <span className="wk-seal-mono">
            <span>{monoA}</span>
            <i>&amp;</i>
            <span>{monoB}</span>
          </span>
        </div>
      </div>
      <div className="wk-tap">
        <span className="wk-tap-pill">{hint}</span>
        {soundHint && <span className="wk-tap-sound">{soundHint}</span>}
      </div>
    </div>
  )
}
