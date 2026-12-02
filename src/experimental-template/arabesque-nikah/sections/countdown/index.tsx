import type { SectionPlugin } from '../../core'
import Countdown from './Countdown'
import CountdownDivider from './Divider'

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  Divider: CountdownDivider,
  particles: [
    { sprite: 'glint', motion: 'twinkle', count: 6, size: [11, 19], opacity: [0.08, 0.52], zone: 'lower', color: 'lamp' },
    { sprite: 'inlay', motion: 'twinkle', count: 2, size: [8, 11], opacity: [0.12, 0.4], zone: 'margins', color: 'goldBright' },
  ],
}

export default plugin
