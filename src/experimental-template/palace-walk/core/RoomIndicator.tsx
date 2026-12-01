/* Palace Walk — "which room am I in" pill. Tapping it opens the floor plan: jump to any room. */

import { useEffect, useId, useRef, useState } from 'react'

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

interface Props {
  labels: string[]
  current: number
  onSelect: (index: number) => void
}

export default function RoomIndicator({ labels, current, onSelect }: Props) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className={`pw-rooms${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="pw-rooms__pill"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="pw-rooms__num">{NUMERALS[current] ?? current + 1}</span>
        <span className="pw-rooms__label">{labels[current]}</span>
      </button>
      <ol className="pw-rooms__list" id={listId} hidden={!open}>
        {labels.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              aria-current={i === current ? 'location' : undefined}
              onClick={() => {
                setOpen(false)
                onSelect(i)
              }}
            >
              <span className="pw-rooms__num">{NUMERALS[i] ?? i + 1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
