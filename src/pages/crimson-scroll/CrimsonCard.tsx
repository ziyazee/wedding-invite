import type { CSSProperties, ReactNode, Ref } from 'react'
import { EditableText } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import { BACKDROP, CRIMSON_TEMPLATE } from './crimsonData'
import { useRevealOnce } from './CrimsonParts'

type Tag = 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'div'

/** Editable text node carrying this template's id prefix (`t30.…`). */
export function T({ as = 'p', field, label, className, style, children, ...rest }: {
  as?: Tag
  field: string
  label: string
  className?: string
  style?: CSSProperties
  children?: ReactNode
  dir?: 'rtl'
  lang?: string
}) {
  return (
    <EditableText as={as} textId={`t${CRIMSON_TEMPLATE}.${field}`} label={label} className={className} style={style} {...rest}>
      {children}
    </EditableText>
  )
}

/** Names that would not fit the display size get a smaller one. */
export const sizeClass = (text: string, long = 14, xlong = 22) => (text.length > xlong ? 'cs-xlong' : text.length > long ? 'cs-long' : '')

/** The painted parchment that sits behind a page or the scrolling cards. */
export function Backdrop({ children, innerRef, className = '' }: { children?: ReactNode; innerRef?: Ref<HTMLDivElement>; className?: string }) {
  return (
    <div className={`cs-art ${className}`} ref={innerRef}>
      <img className="cs-art-backdrop" src={BACKDROP} alt="" aria-hidden="true" />
      <div className="cs-stage">
        <img className="cs-stage-bg" src={BACKDROP} alt="" />
        {children}
      </div>
    </div>
  )
}

export function CardDivider() {
  return <div className="cs-card-div"><div className="cs-cl" /><div className="cs-cd" /><div className="cs-cl" /></div>
}

/** A gold-framed card that tilts up into view the first time it scrolls in.
 * The wrapper animates; the section inside owns the card's own geometry. */
export default function Card({ section, labelField, label, top, className = 'cs-card', children, id }: {
  section: string
  labelField?: string
  label?: string
  top?: ReactNode
  className?: string
  children?: ReactNode
  id?: string
}) {
  const [ref, shown] = useRevealOnce<HTMLDivElement>(0.1)
  return (
    <div ref={ref} className={`cs-reveal${shown ? ' is-visible' : ''}`}>
      <InvitationSection as="div" data-invite-section={section} className={className} id={id}>
        <span className="cs-shine" aria-hidden="true" />
        {top}
        <CardDivider />
        {label && labelField && <T field={labelField} label={`${section} · label`} className="cs-card-lbl">{label}</T>}
        {children}
      </InvitationSection>
    </div>
  )
}
