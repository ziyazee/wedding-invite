/* Kerala Dawn — vector particle sprites. Inline SVG, tinted with currentColor, zero raster requests.
   Kerala Hindu (Malayali Vivaham) subjects: nilavilakku deepam flame, mulla jasmine, golden kanikkonna,
   sacred thamara lotus petal, thulasi basil leaf, woven kuruthola leaflet, aalila banyan leaf, nellu paddy. */

import type { SpriteKind } from '../contract'

export function Sprite({ kind }: { kind: SpriteKind }) {
  switch (kind) {
    case 'sparkle':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0 C12.8 7.2 16.8 11.2 24 12 C16.8 12.8 12.8 16.8 12 24 C11.2 16.8 7.2 12.8 0 12 C7.2 11.2 11.2 7.2 12 0Z" fill="currentColor" />
        </svg>
      )
    case 'petal':
      return (
        <svg viewBox="0 0 24 32" aria-hidden="true">
          <path d="M12 1 C20 8 22 20 12 31 C2 20 4 8 12 1Z" fill="currentColor" />
          <path d="M12 6 C12.6 14 12.4 22 12 28" stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" fill="none" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 24 32" aria-hidden="true">
          <path d="M12 1 C23 10 21 25 12 31 C3 25 1 10 12 1Z" fill="currentColor" />
          <path d="M12 4 L12 30 M12 12 L7 8 M12 18 L17 13 M12 24 L8 21" stroke="rgba(0,0,0,0.22)" strokeWidth="0.8" fill="none" />
        </svg>
      )
    case 'ember':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <defs>
            <radialGradient id="kd-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#kd-ember-g)" />
        </svg>
      )
    case 'firefly':
      /* Paddy-bank firefly: warm golden bioluminescence with soft nocturnal halo. */
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="kd-firefly-g">
              <stop offset="0" stopColor="#FFF7D4" stopOpacity="1" />
              <stop offset="0.28" stopColor="currentColor" stopOpacity="0.85" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#kd-firefly-g)" />
        </svg>
      )
    case 'deepam':
      /* Nilavilakku wick flame: calm upright golden flame teardrop with glowing ivory core. */
      return (
        <svg viewBox="0 0 20 30" aria-hidden="true">
          <path d="M10 1 C15.5 9.5 17 17.5 10 28 C3 17.5 4.5 9.5 10 1Z" fill="currentColor" opacity="0.88" />
          <path d="M10 8 C13 13 13.4 18.5 10 24.5 C6.6 18.5 7 13 10 8Z" fill="#FFF8DC" opacity="0.92" />
        </svg>
      )
    case 'mulla':
      /* Mulla (Jasminum sambac): five ivory petals around a warm golden calyx. */
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g fill="currentColor">
            <ellipse cx="12" cy="5.2" rx="3.5" ry="5" />
            <ellipse cx="18.5" cy="10" rx="3.5" ry="5" transform="rotate(72 18.5 10)" />
            <ellipse cx="16" cy="17.6" rx="3.5" ry="5" transform="rotate(144 16 17.6)" />
            <ellipse cx="8" cy="17.6" rx="3.5" ry="5" transform="rotate(216 8 17.6)" />
            <ellipse cx="5.5" cy="10" rx="3.5" ry="5" transform="rotate(288 5.5 10)" />
          </g>
          <circle cx="12" cy="12" r="2.1" fill="#D8A944" />
        </svg>
      )
    case 'kanikkonna':
      /* Kanikkonna (Cassia fistula): golden five-petal Kerala state blossom with curved stamens. */
      return (
        <svg viewBox="0 0 26 26" aria-hidden="true">
          <g fill="currentColor">
            <ellipse cx="13" cy="5.4" rx="4.2" ry="4.8" />
            <ellipse cx="20.2" cy="10.6" rx="4.2" ry="4.8" transform="rotate(70 20.2 10.6)" />
            <ellipse cx="17.6" cy="19.2" rx="4.2" ry="4.8" transform="rotate(142 17.6 19.2)" />
            <ellipse cx="8.4" cy="19.2" rx="4.2" ry="4.8" transform="rotate(218 8.4 19.2)" />
            <ellipse cx="5.8" cy="10.6" rx="4.2" ry="4.8" transform="rotate(290 5.8 10.6)" />
          </g>
          <path d="M13 13 C15 15 16 17 14 19 M13 13 C11 15 10 17 12 19" stroke="#8C5B14" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <circle cx="13" cy="13" r="1.6" fill="#9E6516" />
        </svg>
      )
    case 'thamara':
      /* Sacred pink thamara lotus petal: cupped pointed tip with fine central rib. */
      return (
        <svg viewBox="0 0 22 30" aria-hidden="true">
          <path d="M11 1 C19.5 9 20.5 21 11 29 C1.5 21 2.5 9 11 1Z" fill="currentColor" />
          <path d="M11 4 V26 M11 12 C8.5 15 7.5 19 8.5 23 M11 12 C13.5 15 14.5 19 13.5 23" stroke="rgba(255,248,238,0.42)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    case 'thulasi':
      /* Sacred thulasi (holy basil) leaf with softly scalloped margin and stem. */
      return (
        <svg viewBox="0 0 22 32" aria-hidden="true">
          <path d="M11 2 C17 6 19.5 13 17.5 20 C16 25 13 27.5 11 29 C9 27.5 6 25 4.5 20 C2.5 13 5 6 11 2Z" fill="currentColor" />
          <path d="M11 4 V31 M11 11 L7 8 M11 16 L15.5 13 M11 21 L7.2 18.2" stroke="rgba(16,38,30,0.38)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'kuruthola':
      /* Woven tender coconut frond (kuruthola) diamond-chevron strip. */
      return (
        <svg viewBox="0 0 14 36" aria-hidden="true">
          <path d="M7 1 L12.5 11 L7 35 L1.5 11 Z" fill="currentColor" />
          <path d="M7 2 V34 M3.5 11 L7 15 L10.5 11 M4.2 18 L7 22 L9.8 18" stroke="rgba(16,38,30,0.32)" strokeWidth="0.75" fill="none" />
        </svg>
      )
    case 'aalila':
      /* Aalila: sacred heart-shaped banyan leaf / Kerala thali silhouette with slender drip tip. */
      return (
        <svg viewBox="0 0 26 32" aria-hidden="true">
          <path d="M13 31 C12.4 26.5 9.5 24 5.5 20 C1.5 16 1.5 9.5 5.8 6.5 C8.8 4.5 11.8 6 13 8.8 C14.2 6 17.2 4.5 20.2 6.5 C24.5 9.5 24.5 16 20.5 20 C16.5 24 13.6 26.5 13 31Z" fill="currentColor" />
          <path d="M13 2 V28 M13 13 L8 10 M13 17 L18 14" stroke="rgba(16,38,30,0.3)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'nellu':
      /* Golden unhusked paddy grain (nellu) from the Nirapara measure. */
      return (
        <svg viewBox="0 0 12 30" aria-hidden="true">
          <path d="M6 1 V6" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M6 5 C10.2 10 10.2 21 6 28 C1.8 21 1.8 10 6 5Z" fill="currentColor" />
          <path d="M6 7 V26" stroke="rgba(125,92,31,0.45)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    case 'mote':
    default:
      return (
        <svg viewBox="0 0 8 8" aria-hidden="true">
          <circle cx="4" cy="4" r="3" fill="currentColor" />
        </svg>
      )
  }
}
