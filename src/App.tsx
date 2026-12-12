import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import { lazySitePage } from './SiteFonts'
import InvitationViewport from './invitations/InvitationViewport'
import InvitationLoading from './invitations/InvitationLoading'
import InvitationLoadingBoundary from './invitations/InvitationLoadingBoundary'
import { isSupabaseConfigured, supabase } from './lib/supabase'

// Route boundaries keep dashboards, editor tools and unrelated designs out of
// the initial guest-page dependency graph.
const Landing = lazySitePage(() => import('./pages/Landing'))
const EmbedTemplates = lazySitePage(() => import('./pages/EmbedTemplates'))
const NewLanding = lazy(() => import('./pages/NewLanding'))
const DesignPage = lazy(() => import('./pages/DesignPage'))
const Create = lazySitePage(() => import('./pages/Create'))
const Preview = lazySitePage(() => import('./pages/Preview'))
const PublicInvite = lazySitePage(() => import('./pages/PublicInvite'))
// Active templates
const EmbroideredGardenPreview = lazySitePage(() => import('./pages/EmbroideredGardenPreview'))
const SecretGardenPreview = lazySitePage(() => import('./pages/SecretGardenPreview'))
const MajesticPreview = lazySitePage(() => import('./pages/MajesticPreview'))
const BloomPreview = lazy(() => import('./pages/bloom/Bloom'))
const ArtfulLoveStoryPreview = lazySitePage(() => import('./pages/ArtfulLoveStoryPreview'))
const ATimelessUnion = lazySitePage(() => import('./pages/ATimelessUnion'))
const ATimelessUnionPreview = lazySitePage(() => import('./pages/ATimelessUnionPreview'))
const TimelessUnionPreview = lazySitePage(() => import('./pages/TimelessUnionPreview'))
const CelebrationsEmbed = lazySitePage(() => import('./pages/a-timeless-union/CelebrationsEmbed'))
const MandapAtDuskPreview = lazySitePage(() => import('./pages/MandapAtDuskPreview'))
const Mahal = lazySitePage(() => import('./templates/Mahal'))
const Tajmahal = lazySitePage(() => import('./templates/Tajmahal'))
const Kerala = lazySitePage(() => import('./templates/Kerala'))
const Pearl = lazy(() => import('./pages/pearl/Pearl'))
const KeralaDawnPreview = lazy(() => import('./pages/KeralaDawnPreview'))
const PunjabiHeritagePreview = lazy(() => import('./pages/PunjabiHeritagePreview'))
const ArabesqueNikahPreview = lazy(() => import('./pages/ArabesqueNikahPreview'))
const TamilWeddingPreview = lazy(() => import('./pages/TamilWeddingPreview'))
const BotanicalPreview = lazy(() => import('./pages/BotanicalPreview'))
const MuslimRoyalPreview = lazy(() => import('./pages/MuslimRoyalPreview'))
const PunjabiWeddingPreview = lazy(() => import('./pages/PunjabiWeddingPreview'))
const RoyalHinduPreview = lazy(() => import('./pages/RoyalHinduPreview'))
const SantoriniBluePreview = lazy(() => import('./pages/SantoriniBluePreview'))
const Darwaza = lazy(() => import('./pages/darwaza/Darwaza'))
const CrimsonScroll = lazy(() => import('./pages/crimson-scroll/CrimsonScroll'))
const WisteriaGarden = lazy(() => import('./pages/wisteria-garden/WisteriaGarden'))
const WisteriaNikah = lazy(() => import('./pages/wisteria-nikah/WisteriaNikah'))
// Testing templates
const MaroonLetter = lazySitePage(() => import('./pages/MaroonLetter'))
const EmeraldParchment = lazySitePage(() => import('./pages/EmeraldParchment'))
const ShaadiPathT02 = lazySitePage(() => import('./pages/ShaadiPathT02'))
const DestinationWedding = lazySitePage(() => import('./pages/DestinationWedding'))
const Raabta = lazy(() => import('./pages/raabta/Raabta'))
const Qubool = lazySitePage(() => import('./pages/Qubool'))
const Mangal = lazySitePage(() => import('./pages/Mangal'))
const Viah = lazySitePage(() => import('./pages/Viah'))
// Future use cases
const BirthdayInvite = lazySitePage(() => import('./pages/BirthdayInvite'))
const HousewarmingInvite = lazySitePage(() => import('./pages/HousewarmingInvite'))
// Deprecated templates
const Design4 = lazySitePage(() => import('./pages/Design4'))
const Design8 = lazySitePage(() => import('./pages/Design8'))
const Design9 = lazySitePage(() => import('./pages/Design9'))
const Design10 = lazySitePage(() => import('./pages/Design10'))
const Design11 = lazySitePage(() => import('./pages/Design11'))
const Design12 = lazySitePage(() => import('./pages/Design12'))
const Design15 = lazySitePage(() => import('./pages/Design15'))
const Design16 = lazySitePage(() => import('./pages/Design16'))
const Design17 = lazySitePage(() => import('./pages/Design17'))
const RoyalGrace = lazy(() => import('./pages/RoyalGrace'))
const GeneratedInvitation = lazy(() => import('./pages/GeneratedInvitation'))
const StoreLanding = lazy(() => import('./pages/StoreLanding'))
const CompanyPreview = lazy(() => import('./pages/CompanyPreview'))
const Privacy = lazy(() => import('./pages/Privacy'))

function getInviteSlug(): string | null {
  const host = window.location.hostname
  if (host.endsWith('.shaadiinvites.in') && host !== 'www.shaadiinvites.in') {
    return host.slice(0, -'.shaadiinvites.in'.length) || null
  }
  return new URLSearchParams(window.location.search).get('invite')
}
const Login = lazySitePage(() => import('./pages/auth/Login'))
const AccountSetup = lazySitePage(() => import('./pages/auth/AccountSetup'))
const ClientDashboard = lazySitePage(() => import('./pages/ClientDashboard'))
const ClientDashboardTesting = lazySitePage(() => import('./pages/ClientDashboard').then(m => ({ default: m.ClientDashboardTesting })))
const Edits = lazySitePage(() => import('./pages/Edits'))
const ClientLivePreview = lazy(() => import('./pages/ClientLivePreview'))
const AdminDashboard = lazySitePage(() => import('./pages/AdminDashboard'))
const OrderManagement = lazySitePage(() => import('./pages/OrderManagement'))

function SingleSegmentRoute() {
  const { slug = '' } = useParams()
  if (/^(?:test-)?\d+-[A-Za-z0-9_-]{16}$/.test(slug)) return <OrderManagement />
  return <GeneratedInvitation />
}

const SUBDOMAIN_CACHE_KEY = 'si:subdomain:'

function SubdomainResolver({ slug }: { slug: string }) {
  const { pathname } = useLocation()
  const [target, setTarget] = useState<'store' | 'invitation' | null>(() => {
    try { return sessionStorage.getItem(SUBDOMAIN_CACHE_KEY + slug) as 'store' | 'invitation' | null } catch { return null }
  })

  useEffect(() => {
    if (target) return
    if (!supabase || !isSupabaseConfigured) { setTarget('invitation'); return }
    let cancelled = false
    supabase.rpc('resolve_subdomain', { p_slug: slug }).then(({ data, error }) => {
      if (cancelled) return
      const resolved = !error && data?.type === 'store' ? 'store' : 'invitation'
      try { sessionStorage.setItem(SUBDOMAIN_CACHE_KEY + slug, resolved) } catch {}
      setTarget(resolved as 'store' | 'invitation')
    })
    return () => { cancelled = true }
  }, [slug, target])

  if (pathname === '/preview') return <CompanyPreview slug={slug} />
  if (!target) return null
  if (target === 'store') return <Suspense fallback={null}><StoreLanding slug={slug} /></Suspense>
  return <GeneratedInvitation overrideSlug={slug} />
}

export default function App() {
  const { pathname } = useLocation()
  const invitationRoute = pathname === '/client/live-preview' || (
    pathname !== '/' &&
    !/^\/(?:client|admin|login|account|dashboard|create|newDesign|testing567|edits|privacy|new-landing|tmp-landing|embed|designs)(?:\/|$)/.test(pathname) &&
    !/^\/(?:test-)?\d+-[A-Za-z0-9_-]{16}\/?$/.test(pathname)
  )
  // Store previews must reach the shared renderer on the same origin so they
  // can read the selected invitation from sessionStorage.
  const inviteSlug = pathname === '/client/live-preview' ? null : getInviteSlug()
  if (inviteSlug) {
    return (
      <InvitationViewport><Suspense fallback={<InvitationLoading />}>
        <SubdomainResolver slug={inviteSlug} />
      </Suspense></InvitationViewport>
    )
  }
  return (
    <InvitationViewport><Suspense fallback={invitationRoute ? <InvitationLoading /> : null}>
    <InvitationLoadingBoundary key={pathname} enabled={invitationRoute && pathname !== '/client/live-preview'}><Routes>
      <Route path="/" element={<NewLanding />} />
      <Route path="/embed/templates" element={<EmbedTemplates />} />
      <Route path="/new-landing" element={<NewLanding />} />
      <Route path="/designs/:slug" element={<DesignPage />} />
      <Route path="/tmp-landing" element={<Landing />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/login" element={<Login />} />
      <Route path="/account/setup" element={<AccountSetup />} />
      <Route path="/client/dashboard" element={<ClientDashboard />} />
      <Route path="/testing567" element={<ClientDashboardTesting />} />
      <Route path="/edits" element={<Edits />} />
      <Route path="/client/live-preview" element={<ClientLivePreview />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/dashboard" element={<Navigate to="/" replace />} />
      <Route path="/create" element={<Create />} />
      <Route path="/preview/:id" element={<Preview />} />
      <Route path="/invite/:slug" element={<PublicInvite />} />
      <Route path="/newDesign" element={<Navigate to="/dashboard" replace />} />
      {/* Active templates */}
      <Route path="/embroidered-garden" element={<EmbroideredGardenPreview />} />
      <Route path="/secret-garden" element={<SecretGardenPreview />} />
      <Route path="/majestic" element={<MajesticPreview />} />
      <Route path="/bloom" element={<BloomPreview />} />
      <Route path="/the-artful-love-story" element={<ArtfulLoveStoryPreview />} />
      <Route path="/templates/a-timeless-union/celebrations" element={<CelebrationsEmbed />} />
      <Route path="/arjunbhavana" element={<ATimelessUnion />} />
      <Route path="/a-timeless-union" element={<ATimelessUnionPreview />} />
      <Route path="/timeless-union" element={<TimelessUnionPreview />} />
      <Route path="/mandap-at-dusk" element={<MandapAtDuskPreview />} />
      <Route path="/mahal" element={<Mahal />} />
      <Route path="/tajmahal" element={<Tajmahal />} />
      <Route path="/kerala" element={<Kerala />} />
      <Route path="/pearl" element={<Pearl />} />
      <Route path="/kerala-dawn" element={<KeralaDawnPreview />} />
      <Route path="/punjabi-heritage" element={<PunjabiHeritagePreview />} />
      <Route path="/arabesque-nikah" element={<ArabesqueNikahPreview />} />
      <Route path="/tamil-wedding" element={<TamilWeddingPreview />} />
      <Route path="/botanical" element={<BotanicalPreview />} />
      <Route path="/muslim-royal" element={<MuslimRoyalPreview />} />
      <Route path="/punjabi-wedding" element={<PunjabiWeddingPreview />} />
      <Route path="/royal-hindu" element={<RoyalHinduPreview />} />
      <Route path="/santorini-blue" element={<SantoriniBluePreview />} />
      <Route path="/darwaza" element={<Darwaza />} />
      <Route path="/crimson-scroll" element={<CrimsonScroll />} />
      <Route path="/wisteria-garden" element={<WisteriaGarden />} />
      <Route path="/wisteria-nikah" element={<WisteriaNikah />} />
      {/* Testing templates */}
      <Route path="/maroon-letter" element={<MaroonLetter />} />
      <Route path="/emerald-parchment" element={<EmeraldParchment />} />
      <Route path="/royal-jodhpur" element={<ShaadiPathT02 />} />
      <Route path="/destination-wedding" element={<DestinationWedding />} />
      <Route path="/raabta" element={<Raabta />} />
      <Route path="/qubool" element={<Qubool />} />
      <Route path="/mangal" element={<Mangal />} />
      <Route path="/viah" element={<Viah />} />
      {/* Future use cases */}
      <Route path="/birthday" element={<BirthdayInvite />} />
      <Route path="/housewarming" element={<HousewarmingInvite />} />
      {/* Deprecated templates (named routes only) */}
      <Route path="/blossom-and-oud" element={<Design4 />} />
      <Route path="/noor" element={<Design8 />} />
      <Route path="/sunehri" element={<Design9 />} />
      <Route path="/yasmin" element={<Design10 />} />
      <Route path="/maitri" element={<Design11 />} />
      <Route path="/kiran" element={<Design12 />} />
      <Route path="/ivory-arch" element={<Design15 />} />
      <Route path="/mangal" element={<Design16 />} />
      <Route path="/gulabi-mandap" element={<Design17 />} />
      <Route path="/royal-grace" element={<RoyalGrace />} />
      {/* Resolves both legacy orderId/names and fallback names/orderId by the full path. */}
      <Route path="/:orderNumber/:slug" element={<GeneratedInvitation />} />
      <Route path="/:slug" element={<SingleSegmentRoute />} />
    </Routes></InvitationLoadingBoundary></Suspense></InvitationViewport>
  )
}
