# Palace Walk — storyboard

A modern-royal Indian Muslim Nikah told as one continuous walk through a contemporary marble palace.
Not a golden clone: no stacked sections, cards-with-dividers or particle layers. The page is a sticky
camera stage plus a scrolling track of room blocks.

## Direction (carried from muslim-wed, user-approved)
- Contemporary palace luxury: ivory marble, ivory silk drapes, white roses and peonies, crystal candle
  chandeliers, fine gold-leaf hairlines, pearls, sage plaster. Soft warm editorial light.
- **Banned:** lanterns/fanoos, rosewater sprinklers or attar trays, star pendants, khatam/shamsa star
  motifs, Mughal garden or tomb scenes, any people or animals. Bismillah once, as live Amiri text.

## Camera model
- Each room = **mid plate** (full-bleed wall, 9:16, a centred arched doorway keyed transparent) +
  **fore plate** (frame elements on the edges: drapes, pillars, roses, chandelier; transparent centre).
- The view through room *n*'s doorway is room *n+1*'s mid plate, sitting behind it at a smaller scale.
- **Rest:** camera holds while that room's content scrolls over the stage.
- **Travel:** fore scales fast and fades; mid scales about its doorway centre until the opening fills
  the screen, then fades; the next room's mid grows from its "seen through a doorway" scale to 1.
- Doorways are centred horizontally (the stage is always a phone-aspect frame), so only the doorway's
  vertical centre is stored per room.
- Reduced motion: no camera. Each room renders as a still scene with its content.

## Rooms
| # | Room | Content | Doorway |
|---|---|---|---|
| 1 | Palace gate at dusk (exterior forecourt) | Bismillah, names, date, tap monogram seal (music) | the great gate |
| 2 | Entrance hall (rotunda, chandelier) | The two families | arch to the courtyard |
| 3 | Fountain courtyard (open sky, reflecting pool) | Countdown | arcade arch to the gallery |
| 4 | Arched gallery (long colonnade) | One arch per event, 1–N events | far door to the durbar hall |
| 5 | Durbar hall (mirrored, chandeliers) | RSVP | balcony doors |
| 6 | Moonlit balcony over the city | Blessing, sign-off (no doorway) | — |

## Asset manifest
Mid plates are 9:16, generated with the doorway opening filled flat blue, keyed by padding with the
sampled doorway colour and running `key.py`. Fore plates are generated on flat blue.

| File | Room | Kind |
|---|---|---|
| gate-mid.webp | 1 | mid, doorway keyed |
| gate-fore.webp | 1 | fore |
| hall-mid.webp | 2 | mid, doorway keyed |
| hall-fore.webp | 2 | fore |
| court-mid.webp | 3 | mid, doorway keyed |
| court-fore.webp | 3 | fore |
| gallery-mid.webp | 4 | mid, doorway keyed |
| gallery-arch.webp | 4 | fore, repeated per event |
| durbar-mid.webp | 5 | mid, doorway keyed |
| durbar-fore.webp | 5 | fore |
| balcony-scene.jpg | 6 | opaque end scene |
| balcony-fore.webp | 6 | fore |

Prototype gate: rooms 1–2 plus court-mid (the view through the hall doorway).
