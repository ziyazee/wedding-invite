/* Kerala Dawn — music toggle. Rendered by the renderer when a music source exists.
   `floating` is the fixed corner control used once the opening has scrolled away; `opening` sits inside the
   opening section, exactly over the AI mark baked into the lower-right of the opening video. */

import type { MusicApi } from './contract'

export default function MusicButton({ music, placement = 'floating' }: { music: MusicApi; placement?: 'floating' | 'opening' }) {
  if (!music.available) return null
  return (
    <button
      type="button"
      className={`kd-music${placement === 'opening' ? ' kd-music--opening' : ''}${music.playing ? ' is-playing' : ''}`}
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
