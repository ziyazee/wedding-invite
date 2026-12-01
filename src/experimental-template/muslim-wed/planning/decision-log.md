# Decision Log — `muslim-wed`

| Timestamp (UTC+5:30) | Gate / Topic | Decision | Source |
|---|---|---|---|
| 2026-12-01 02:48 | Template Name & Opening Media | Folder/route name: `muslim-wed` (`/experimental/muslim-wed`). Opening media: video `/Users/mziya/Downloads/Luxury_wedding_entrance_video_ge…_91c77611_1080p.mp4` (1080×1920, 10.0s). | User |
| 2026-12-01 02:50 | Feeling & Tradition | Feeling: **Modern and royal**. Tradition selected via structured prompt: **Contemporary royal Indian Muslim — courtly nikah and walima, not one region's folk style**. | User |
| 2026-12-01 03:30 | Direction correction | User rejected lanterns and stereotypical "Muslim" props. Visual world reset to **contemporary palace luxury** taken from the Opening film: marble, ivory silk, white roses/peonies, crystal chandeliers, gold-leaf hairlines, monogram crest. Banned: lanterns (fanoos), gulabpash/ittardan trays, star pendants, khatam/shamsa star motifs, Mughal garden/tomb scenes. Bismillah kept once at the top. Kept valance + two floral corners; regenerated countdown salon, closing aisle, marble crest, rose garland, RSVP envelope. | User |
| 2026-12-01 04:20 | Build & verification | All six sections re-skinned in the modern-royal direction (monogram seal, arch-and-pearl ornaments, marble cards, crystal/pearl/rose particles). audit.sh passed; tsc clean; QA (normal + reduced) without console errors or overflow; RSVP, map, calendar and .ics verified; long-text, 1-event and 6-event stress layouts checked. No commits. | Agent |
| 2026-12-01 02:51 | Model Checkpoint 1 | Confirmed reference direction model checkpoint (`done`). Completed cultural research (`cultural-direction.md`) and Opening video frame/pixel analysis (`reference-analysis.md`). | User |
