import { useRef } from 'react'
import { gsap, useGSAP } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import valance from '../../assets/generated/family-valance.webp'
import crest from '../../assets/generated/family-crest.webp'
import corner from '../../assets/generated/family-corner.webp'
import CoupleDivider from './Divider'
import './couple.css'

interface HouseholdProps {
  side: 'groom' | 'bride'
  name: string
  father: string
  mother: string
  relation: string
}

function Household({ side, name, father, mother, relation }: HouseholdProps) {
  const who = side === 'groom' ? 'Groom' : 'Bride'
  const hasFather = Boolean(father.trim())
  const hasMother = Boolean(mother.trim())
  return (
    <article className="an-household">
      <img className="an-household__crest" src={crest} alt="" loading="lazy" />
      <h3><CatalogText field={`couple.${side}`} label={`${who} name`}>{name}</CatalogText></h3>
      {hasFather || hasMother ? (
        <>
          <span className="an-household__rule" aria-hidden="true" />
          <p className="an-household__relation"><CatalogText field={`couple.${side}-label`} label={`${who} family label`}>{relation}</CatalogText></p>
          <p>
            {hasFather ? <CatalogText field={`couple.${side}-father`} label={`${who} family`}>{father}</CatalogText> : null}
            {hasFather && hasMother ? ' & ' : null}
            {hasMother ? <CatalogText field={`couple.${side}-mother`} label={`${who} family, continued`}>{mother}</CatalogText> : null}
          </p>
        </>
      ) : null}
      <img className="an-household__corner" src={corner} alt="" loading="lazy" />
      <img className="an-household__corner an-household__corner--right" src={corner} alt="" loading="lazy" />
    </article>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple } = data
  const sectionId = useCatalogSection('couple')
  const groomHouse = <Household side="groom" name={couple.groomFullName} father={couple.groomFather} mother={couple.groomMother} relation={couple.groomParentLabel ?? 'Son of'} />
  const brideHouse = <Household side="bride" name={couple.brideFullName} father={couple.brideFather} mother={couple.brideMother} relation={couple.brideParentLabel ?? 'Daughter of'} />
  useGSAP(() => {
    if (ctx.reducedMotion) return
    gsap.from('.an-house__valance', { opacity: 0, duration: 1.1, scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true } })
    gsap.utils.toArray<HTMLElement>('.an-household').forEach(card => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
      tl.from(card, { opacity: 0, scale: 0.98, duration: 0.7 })
        .from(card.querySelectorAll('h3,p'), { opacity: 0, stagger: 0.08, duration: 0.55 }, 0.16)
        .from(card.querySelector('.an-household__crest'), { opacity: 0, duration: 0.9 }, 0.24)
    })
    gsap.from('.an-house__vine path', { strokeDashoffset: 1, stagger: 0.08, duration: 1.25, scrollTrigger: { trigger: '.an-house__vine', once: true } })
  }, { scope: ref, dependencies: [ctx.reducedMotion], revertOnUpdate: true })
  return (
    <section ref={ref} className="an-section an-house" aria-labelledby="an-family-title" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img src={valance} className="an-house__valance" alt="" loading="lazy" />
      <div className="an-section__inner">
        <h2 id="an-family-title">Our families</h2>
        {data.heading && <p className="an-house__invitation"><CatalogText field="couple.heading" label="Invitation line">{data.heading}</CatalogText></p>}
        {data.brideFirst ? brideHouse : groomHouse}
        <svg aria-hidden="true" className="an-house__vine" viewBox="0 0 104 66">
          <path pathLength="1" d="M10 5Q42 3 50 28T93 59M50 28Q36 36 26 21Q40 18 50 28Z" />
          <path pathLength="1" d="M94 5Q62 3 54 28T11 59M54 28Q68 36 78 21Q64 18 54 28Z" />
        </svg>
        {data.brideFirst ? groomHouse : brideHouse}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'couple',
  Component: Couple,
  particles: [
    { sprite: 'leaf-tip', motion: 'drift', count: 4, size: [8, 13], opacity: [0.12, 0.35], zone: 'margins', color: 'goldDeep' },
  ],
  Divider: CoupleDivider,
}
export default plugin
