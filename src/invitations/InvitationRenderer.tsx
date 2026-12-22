import { lazy, Suspense, useEffect, useMemo } from 'react'
import type { InvitationData } from './model'
import { displayName } from './model'
import type { RsvpTarget } from './rsvp'
import { InvitationContext } from './context'
import SiteFonts from '../SiteFonts'
import InvitationLoading from './InvitationLoading'
import InvitationLoadingBoundary from './InvitationLoadingBoundary'
import { applyInvitationViewportTheme } from './invitationViewportTheme'
import { useInvitationMusicRange } from './useInvitationMusicRange'
const PersonalMusic = lazy(() => import('./PersonalMusic'))
const AnimatedInvitation = lazy(() => import('./AnimatedInvitation'))
const NewDesign = lazy(() => import('../pages/NewDesign'))
const Design4 = lazy(() => import('../pages/Design4'))
const RoyalGrace = lazy(() => import('../pages/RoyalGrace'))
const Majestic = lazy(() => import('../pages/majestic/Majestic'))
const SecretGarden = lazy(() => import('../pages/secret-garden/SecretGarden'))
const EmbroideredGarden = lazy(() => import('../pages/embroidered-garden/EmbroideredGarden'))
const Design8 = lazy(() => import('../pages/Design8'))
const Design9 = lazy(() => import('../pages/Design9'))
const Design10 = lazy(() => import('../pages/Design10'))
const Design11 = lazy(() => import('../pages/Design11'))
const Design12 = lazy(() => import('../pages/Design12'))
const ArtfulLoveStory = lazy(() => import('../pages/ArtfulLoveStory'))
const ATimelessUnion = lazy(() => import('../pages/ATimelessUnion'))
const Design15 = lazy(() => import('../pages/Design15'))
const Design16 = lazy(() => import('../pages/Design16'))
const Design17 = lazy(() => import('../pages/Design17'))
const MandapAtDusk = lazy(() => import('../pages/MandapAtDusk'))
const Tajmahal = lazy(() => import('../templates/Tajmahal'))
const Kerala = lazy(() => import('../templates/Kerala'))
const TextLayoutLayer = lazy(() => import('./TextLayoutLayer'))
const BloomNative = lazy(() => import('../pages/bloom/Bloom'))
const RaabtaNative = lazy(() => import('../pages/raabta/Raabta'))
const PearlNative = lazy(() => import('../pages/pearl/Pearl'))
const PunjabiHeritageOrder = lazy(() => import('../experimental-template/punjabi-heritage').then(module => ({ default: module.PunjabiHeritageOrder })))
const ArabesqueNikahOrder = lazy(() => import('../experimental-template/arabesque-nikah').then(module => ({ default: module.ArabesqueNikahOrder })))
const TamilWeddingOrder = lazy(() => import('../experimental-template/tamil-wedding').then(module => ({ default: module.TamilWeddingOrder })))
const BotanicalOrder = lazy(() => import('../experimental-template/botanical').then(module => ({ default: module.BotanicalOrder })))
const MuslimRoyalOrder = lazy(() => import('../experimental-template/muslim-royal').then(module => ({ default: module.MuslimRoyalOrder })))
const PunjabiWeddingOrder = lazy(() => import('../experimental-template/punjabi-wedding').then(module => ({ default: module.PunjabiWeddingOrder })))
const RoyalHinduOrder = lazy(() => import('../experimental-template/royal-hindu').then(module => ({ default: module.RoyalHinduOrder })))
const SantoriniBlueOrder = lazy(() => import('../experimental-template/santorini-blue').then(module => ({ default: module.SantoriniBlueOrder })))
const DarwazaNative = lazy(() => import('../pages/darwaza/Darwaza'))
const CrimsonScrollNative = lazy(() => import('../pages/crimson-scroll/CrimsonScroll'))
const WisteriaGardenNative = lazy(() => import('../pages/wisteria-garden/WisteriaGarden'))
const WisteriaNikahNative = lazy(() => import('../pages/wisteria-nikah/WisteriaNikah'))
const KeralaDawnOrder = lazy(() => import('../experimental-template/kerala-dawn').then(module => ({ default: module.KeralaDawnOrder })))
const OrderFrameInvitation = lazy(() => import('./OrderFrameInvitation'))
const DesignedByFooter = lazy(() => import('./components/DesignedByFooter'))

const templateComponent: Record<number, React.LazyExoticComponent<React.ComponentType<any>>> = {
  1: RoyalGrace,
  3: ATimelessUnion,
  4: MandapAtDusk,
  17: Tajmahal,
  18: Kerala,
  8: ArtfulLoveStory,
  101: NewDesign,
  104: Design4,
  108: Design8,
  109: Design9,
  110: Design10,
  111: Design11,
  112: Design12,
  115: Design15,
  116: Design16,
  117: Design17,
}

const fallback = <InvitationLoading />

// Saved defaults from public/edits/4.json; order-specific edits take precedence.
const mandapDefaultElements = {
  't4.opening.groom': { x: 0.05466229642801617, y: -0.0879607364128652 },
  't4.opening.bride': { x: 0.04600555268093128, y: -0.08938579412504373 },
  't4.opening.separator': { x: 0.030771170089493937, y: -0.08405437963337561 },
}

export default function InvitationRenderer({ details: raw, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
  const details = useMemo<InvitationData>(() => ({ ...raw, groom: displayName(raw.groom), bride: displayName(raw.bride) }), [raw])
  const animatedDetails = useMemo(() => details, [details])
  useInvitationMusicRange(details.musicStart, details.musicEnd, details.template)

  useEffect(() => {
    const restoreTheme = applyInvitationViewportTheme(document, details.template)
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'invitation-viewport-theme', template: details.template }, window.location.origin)
    }
    return restoreTheme
  }, [details.template])

  return <InvitationContext.Provider value={details}><Suspense fallback={fallback}>
    <InvitationLoadingBoundary key={details.template}>
    {renderTemplate(details, animatedDetails, rsvpTarget)}
    {/* Royal Grace, Mandap at Dusk and Tajmahal render StudioColophon; Crimson Scroll and Wisteria place the shared footer inside their own scroll column. */}
    {![1, 4, 17, 30, 31, 32].includes(details.template) && <DesignedByFooter />}
    </InvitationLoadingBoundary>
  </Suspense></InvitationContext.Provider>
}

function renderTemplate(details: InvitationData, animatedDetails: InvitationData, rsvpTarget: RsvpTarget | undefined) {
  const { template } = details

  // Iframe-based templates with text overlay editing
  if ([9, 10, 11, 12, 14, 15, 16].includes(template)) {
    return <TextLayoutLayer details={details} layout={details.textOverrides}><OrderFrameInvitation key={template} details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  }

  // Native React components with their own layout
  if (template === 7) return <BloomNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 13) return <RaabtaNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 2) return <Majestic details={details} rsvpTarget={rsvpTarget} />
  if (template === 5) return <SecretGarden details={details} rsvpTarget={rsvpTarget} />
  if (template === 6) return <EmbroideredGarden details={details} rsvpTarget={rsvpTarget} />
  if (template === 19) return <PearlNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 20) return <TextLayoutLayer details={details} layout={details.textOverrides}><KeralaDawnOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 21) return <TextLayoutLayer details={details} layout={details.textOverrides}><PunjabiHeritageOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 22) return <TextLayoutLayer details={details} layout={details.textOverrides}><ArabesqueNikahOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 23) return <TextLayoutLayer details={details} layout={details.textOverrides}><TamilWeddingOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 24) return <TextLayoutLayer details={details} layout={details.textOverrides}><BotanicalOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 25) return <TextLayoutLayer details={details} layout={details.textOverrides}><MuslimRoyalOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 26) return <TextLayoutLayer details={details} layout={details.textOverrides}><PunjabiWeddingOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 27) return <TextLayoutLayer details={details} layout={details.textOverrides}><RoyalHinduOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>
  if (template === 29) return <DarwazaNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 30) return <CrimsonScrollNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 31) return <WisteriaGardenNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 32) return <WisteriaNikahNative details={details} rsvpTarget={rsvpTarget} />
  if (template === 28) return <TextLayoutLayer details={details} layout={details.textOverrides}><SantoriniBlueOrder details={details} rsvpTarget={rsvpTarget} /></TextLayoutLayer>

  // Standalone page component (no SiteFonts or TextLayoutLayer)
  if (template === 1) return <RoyalGrace />
  if (template === 17) return <TextLayoutLayer details={details} layout={details.textOverrides}><Tajmahal rsvpTarget={rsvpTarget} /></TextLayoutLayer>

  // Page components or AnimatedInvitation, wrapped in SiteFonts + TextLayoutLayer
  const Component = templateComponent[template]
  const content = Component
    ? <Component />
    : <InvitationContext.Provider value={animatedDetails}><AnimatedInvitation details={animatedDetails} rsvpTarget={rsvpTarget} /></InvitationContext.Provider>

  return <>
    {(template === 101 || template === 108) && details.music && <PersonalMusic src={details.music} />}
    <SiteFonts />
    <TextLayoutLayer details={details} layout={template === 4 ? {
      version: 1,
      elements: {
        ...mandapDefaultElements,
        ...details.textOverrides?.elements,
        ...Object.fromEntries(Object.entries(mandapDefaultElements).map(([id, defaults]) => [id, { ...defaults, ...details.textOverrides?.elements[id] }])),
      },
    } : details.textOverrides}>{content}</TextLayoutLayer>
  </>
}
