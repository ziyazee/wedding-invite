import type { InvitationTemplate } from '../invitations/templateCatalog'

export const FONT_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap'
const WHATSAPP_NUMBER = '917975948093'
export const OFFER = { was: '3,999', now: '699', off: 82 }
// Placeholder list prices until real per-design pricing is set.
const LIST_PRICES = ['3,499', '3,699', '3,999']
export const listPrice = (id: number) => LIST_PRICES[id % LIST_PRICES.length]
export const whatsapp = (message = 'Hi! I would like a wedding invitation.') => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const designSlug = (template: Pick<InvitationTemplate, 'name'>) =>
  template.name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
export const designPath = (template: Pick<InvitationTemplate, 'name'>) => `/designs/${designSlug(template)}`

export type IconName = 'arrow' | 'play' | 'check' | 'dash' | 'close' | 'whatsapp' | 'up' | 'turn' | 'search' | 'heart' | 'eye' | 'shield' | 'back'

export function Icon({ name }: { name: IconName }) {
  if (name === 'whatsapp') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" /></svg>
  const paths = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    back: 'M19 12H5M11 6l-6 6 6 6',
    play: 'M8 5v14l11-7Z',
    check: 'm5 12.5 4.2 4L19 7',
    dash: 'M7 12h10',
    close: 'M6 6l12 12M18 6 6 18',
    up: 'M12 19V5M6 11l6-6 6 6',
    turn: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
    search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20',
    heart: 'M12 20s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20Z',
    eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    shield: 'M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3ZM8.8 12.2l2.2 2.1 4.2-4.3',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

export function Logo() {
  return <img className="nl-logo-img" src="/landing/new-landing/logo-wordmark.png" alt="" width="670" height="90" />
}
