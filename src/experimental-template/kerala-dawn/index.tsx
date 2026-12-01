/* Kerala Dawn — experimental wedding invitation template (Malayali Vivaham).
   Route: /experimental/kerala-dawn  (?opening=image switches to the lamp-lit still opening). */

import './styles/golden.css'
import './sections'

import { GoldenRenderer } from './core'
import type { GoldenConfig, RSVPFormData, WeddingData } from './core'
import { goldenConfig, openingImage } from './config/layout'
import { sampleWedding } from './config/sample'

export interface KeralaDawnProps {
  data?: WeddingData
  config?: GoldenConfig
  onRsvp?: (response: RSVPFormData) => void | Promise<void>
}

export default function KeralaDawn({
  data = sampleWedding,
  config = goldenConfig,
  onRsvp,
}: KeralaDawnProps) {
  const mode =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('opening') : null
  const resolved =
    mode === 'image'
      ? { ...config, opening: { ...config.opening, media: openingImage } }
      : config

  return <GoldenRenderer config={resolved} data={data} onRsvp={onRsvp} />
}
