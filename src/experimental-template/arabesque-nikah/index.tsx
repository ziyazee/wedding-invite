import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { layout } from './config/layout'
import './styles/golden.css'
import './sections'

export default function ArabesqueNikah() {
  return <GoldenRenderer config={layout} data={sampleWedding} />
}
