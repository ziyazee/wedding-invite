/* Kerala Dawn — floating music toggle. Rendered by the renderer when a music source exists. */

import type { MusicApi } from './contract'

export default function MusicButton({ music }: { music: MusicApi }) {
  if (!music.available) return null
  return (
    <button
      type="button"
      className={`kd-music${music.playing ? ' is-playing' : ''}`}
      aria-label={music.playing ? 'Pause wedding music' : 'Play wedding music'}
      aria-pressed={music.playing}
      onClick={music.toggle}
    >
      <span className="kd-music__bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  )
}
