/* Palace Walk — Room VI, the moonlit balcony. The blessing and sign-off, painted into the night sky
   (plate coordinates). The walk ends here. */

import type { WeddingData } from '../core/types'

export default function Balcony({ data, onRestart }: { data: WeddingData; onRestart: () => void }) {
  const { brideName, groomName } = data.couple
  return (
    <div className="pw-balcony">
      <div className="pw-balcony__sky">
        {data.blessing && <p className="pw-balcony__blessing">{data.blessing}</p>}
        <p className="pw-balcony__names">
          {brideName} <span>&amp;</span> {groomName}
        </p>
        {data.personalNote && <p className="pw-balcony__note">{data.personalNote}</p>}
      </div>
      <button type="button" className="pw-balcony__again" onClick={onRestart}>
        Walk again from the gate
      </button>
    </div>
  )
}
