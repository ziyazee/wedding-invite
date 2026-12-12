import type { CSSProperties } from 'react'
import type { Celebration } from '../../invitations/model'
import { eventTime } from '../../invitations/model'
import { downloadCalendar } from '../../invitations/calendar'
import { EditableText } from '../../invitations/components/EditableText'

export interface WkPourEvent extends Celebration {
  key: string
}

interface WkPourProps {
  tid: 't31' | 't32'
  events: WkPourEvent[]
  vessel: string
  /** Spout position as fractions of the vessel artwork. */
  spout: { x: number; y: number }
  vesselWidth: number
  vesselAspect: number
  /** Crest artwork above each card; the icon sits in its medallion (cy and size as percent of crest). */
  crest: { src: string; aspect: number; cy: number; size: number }
  swag: string
  iconFor: (ev: WkPourEvent, index: number) => string
  formatDate: (date: string) => string
  offset: string
  coupleTitle: string
}

export default function WkPour({
  tid,
  events,
  vessel,
  spout,
  vesselWidth,
  vesselAspect,
  crest,
  swag,
  iconFor,
  formatDate,
  offset,
  coupleTitle,
}: WkPourProps) {
  const vesselH = vesselWidth * vesselAspect
  const style = {
    '--wk-vessel-w': `${vesselWidth}px`,
    '--wk-vessel-left': `calc(50% - ${(spout.x * vesselWidth).toFixed(1)}px)`,
    '--wk-spout-y': `${(spout.y * vesselH).toFixed(1)}px`,
    '--wk-spout-ox': `${(spout.x * 100).toFixed(1)}%`,
    '--wk-spout-oy': `${(spout.y * 100).toFixed(1)}%`,
  } as CSSProperties

  return (
    <div className="wk-pour" style={style}>
      <div className="wk-pour-head" aria-hidden="true">
        <img className="wk-vessel" src={vessel} alt="" draggable={false} />
        <span className="wk-drops">
          <i />
          <i />
          <i />
        </span>
      </div>
      <svg className="wk-pour-line" viewBox="0 0 10 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="wk-pour-track" d="M5 0 V1000" />
        <path className="wk-pour-path" d="M5 0 V1000" pathLength={1} />
      </svg>

      <ol className="wk-ev-list">
        {events.map((ev, index) => {
          const timeLabel = eventTime(ev)
          const hasMap = Boolean(ev.map?.trim())
          return (
            <li className="wk-ev" key={ev.key} data-wk-ev="">
              <div className="wk-ev-crest" style={{ aspectRatio: `1 / ${crest.aspect}` }} aria-hidden="true">
                <img className="wk-ev-crest-art" src={crest.src} alt="" draggable={false} />
                <span className="wk-ev-icon" style={{ top: `${crest.cy}%`, width: `${crest.size}%` }}>
                  <img src={iconFor(ev, index)} alt="" draggable={false} />
                </span>
              </div>
              <article className="wk-ev-panel">
                <span className="wk-ev-day" aria-hidden="true">
                  {/^\d{4}-\d{2}-(\d{2})$/.exec(ev.date)?.[1] ?? ''}
                </span>
                <span className="wk-ev-num" aria-hidden="true">
                  No. {String(index + 1).padStart(2, '0')}
                </span>
                <EditableText as="h3" textId={`${tid}.event-${ev.key}.title`} label={`Title · ${ev.title}`} className="wk-ev-title">
                  {ev.title}
                </EditableText>
                <EditableText as="p" textId={`${tid}.event-${ev.key}.date`} label={`Date · ${ev.title}`} className="wk-ev-date">
                  {formatDate(ev.date)}
                </EditableText>
                {timeLabel && (
                  <EditableText as="p" textId={`${tid}.event-${ev.key}.time`} label={`Time · ${ev.title}`} className="wk-ev-time">
                    {timeLabel}
                  </EditableText>
                )}
                <svg className="wk-ev-rule" viewBox="0 0 120 12" aria-hidden="true">
                  <path d="M4 6 H48 M72 6 H116" />
                  <path d="M60 1 L65 6 L60 11 L55 6 Z" className="wk-ev-rule-gem" />
                </svg>
                {ev.venue?.trim() && (
                  <EditableText as="p" textId={`${tid}.event-${ev.key}.venue`} label={`Venue · ${ev.title}`} className="wk-ev-venue">
                    {ev.venue}
                  </EditableText>
                )}
                {ev.address?.trim() && (
                  <EditableText as="p" textId={`${tid}.event-${ev.key}.address`} label={`Address · ${ev.title}`} className="wk-ev-address">
                    {ev.address}
                  </EditableText>
                )}
                {ev.note?.trim() && (
                  <EditableText as="p" textId={`${tid}.event-${ev.key}.note`} label={`Note · ${ev.title}`} className="wk-ev-note">
                    {ev.note}
                  </EditableText>
                )}
                <div className="wk-ev-actions">
                  {hasMap && (
                    <a href={ev.map} target="_blank" rel="noopener noreferrer" className="wk-btn wk-btn-ghost">
                      Directions
                    </a>
                  )}
                  <button type="button" className="wk-btn wk-btn-solid" onClick={() => downloadCalendar(ev, offset, coupleTitle)}>
                    Add to calendar
                  </button>
                </div>
              </article>
              <img className="wk-ev-swag" src={swag} alt="" aria-hidden="true" draggable={false} />
            </li>
          )
        })}
      </ol>
    </div>
  )
}
