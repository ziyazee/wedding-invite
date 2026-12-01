# Sage Garden Nikah — Cultural Direction

Template: `sage-garden-nikah`
Scope: A British South Asian Muslim Nikah, set in a sunlit limestone-ivory and sage Islamic sanctuary with a walled paradise garden.
Inspiration: Cambridge Dream's "Sage & Ivory" Nikah invitation (sample couple Hafsa Hoque & Farhan Salman, hosted by Mr & Mrs Hoque and Mr & Mrs Salman, at University Arms Hotel, Cambridge, England).

**Classification key:**
- **[H]** Historically or traditionally grounded: documented in Islamic scripture, law, art history or long-standing community custom.
- **[M]** Modern practice: contemporary and widely accepted, especially in British Muslim weddings.
- **[D]** Decorative choice: fits the aesthetic but is not specific to the tradition.
- **⚠** Varies by legal school (*madhhab*), community or family. Confirm with the couple before using it.

---

## 1. Cultural and religious overview

### 1.1 The Nikah

- The Nikah (نِكَاح) is the Islamic marriage contract, formally the ***ʿAqd al-Nikāḥ*** (عَقْد النِّكَاح). It is a sacred covenant and a sunnah (prophetic practice), not a sacrament. **Its emotional register is dignified, calm and full of gratitude, not theatrical.** [H]
- Essential pillars and customs: [H]
  - **Ijab-o-Qubool** (إِيجَاب وَقَبُول): offer and acceptance, spoken in one sitting. In South Asian practice, the officiant asks *"Qubool hai?"* ("Do you accept?") and the reply is *"Qubool hai"*, often spoken three times.
  - **Wali** (وَلِيّ): the bride's guardian, usually her father. ⚠ The Shafiʿi, Maliki and Hanbali schools treat the wali's consent as a condition of the marriage; the Hanafi school lets an adult woman contract her own marriage, though the wali's involvement remains strongly customary.
  - **Shuhood** (شُهُود): witnesses, normally two adult Muslim men (or one man and two women in Hanafi jurisprudence).
  - **Mahr** (مَهْر): an obligatory gift from the groom to the bride, which becomes her own property. **Never present it as a dowry paid to the bride's family.** [H]
  - **Khutbat al-Nikah** (خُطْبَة النِّكَاح): a short sermon given before the contract, opening with *Khutbat al-Hajah* and reciting Surah An-Nisa 4:1, Al-Imran 3:102 and Al-Ahzab 33:70–71. [H]
  - **Nikahnama** (نِكَاح نَامَہ): the written marriage contract or certificate, signed by the couple, wali, witnesses and officiant (*Imam* or *Qazi*). [H]
- **Walima** (وَلِيمَة) is the wedding feast hosted after the Nikah — a prophetic sunnah (Sahih al-Bukhari 5167). [H]
- **Spelling:** "Nikah" is standard academic romanisation; "Nikkah" is common British South Asian usage (used in the reference). Keep consistent within copy (`Nikkah` in English invitation wording to match the Cambridge Dream reference). [M]

### 1.2 The British South Asian multi-day context

| Event | Notes | Class |
|---|---|---|
| **Mehendi** (مہندی) | Henna evening hosted primarily by the bride's side with botanicals, henna artistry and festive hospitality. | [H] South Asian custom ⚠ |
| **Nikkah** | The marriage contract ceremony — the spiritual centre of the celebration. | [H] |
| **Walima / Wedding Reception** | The celebratory feast hosted after the Nikah, often held as a formal hotel reception in the UK. | [H] / [M] |

**Default event set for `sage-garden-nikah`:** **Mehendi → Nikkah → Walima Reception** (dynamic array in `sample.ts`, never hardcoded to a fixed count).

---

## 2. Sacred invocations, Quranic verses and adab

### 2.1 Approved sacred text

| Element | Arabic | English | Use | Class |
|---|---|---|---|---|
| **Basmala** | بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ | "In the name of Allah, the Most Gracious, the Most Merciful" | Shown top-centre of the `couple` invitation wording (and optional Opening crown), above host names. | [H] |
| **In shaa Allah** | إِن شَاءَ ٱللَّٰهُ | "If Allah wills" | Placed alongside the countdown / future date announcement (Qur'an 18:23–24). | [H] |
| **Cover verse**: Surah An-Naba 78:8 | وَخَلَقْنَـٰكُمْ أَزْوَٰجًا | "And We created you in pairs" — *Surah An-Naba (78:8)* | Short epigraph in `opening` below the couple names/date. | [H] |
| **Dedicated verse section**: Surah Ar-Rum 30:21 | وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً | "And of His signs is that He created for you from yourselves spouses that you may find tranquility in them; and He placed between you affection and mercy." — *Surah Ar-Rum 30:21* | Hero scripture of the dedicated `verse` section inside an illuminated *sarlawh* / cusped limestone cartouche. | [H] |
| **Sunnah marriage dua & Closing blessing** | بَارَكَ ٱللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ | "May Allah bless our union" | `closing` section quiet limestone arch zone above the twilight pavilion. | [H] / [M] |

### 2.2 Strict placement rules for sacred text (non-negotiable)

1. **Single, deliberate presence.** Each sacred line appears in its dedicated place with generous breathing room — never tiled or repeated as a pattern.
2. **Never decorative material.** Never use Arabic sacred text or letterforms as particles, watermarks, floor tiles, dividers, spinners, bullets, or masks.
3. **Never cropped, rotated, skewed, mirrored, or partially occluded** by drapery, florals, overflow clipping, or parallax layers.
4. **Never near feet, ground planes, or stepped-on surfaces.** Sacred text sits in elevated architectural niches or upper quiet bands, never over floor tiles or stairs.
5. **Calm reveal only.** Opacity/soft-blur reveal on the whole Arabic block only — **never** split Arabic into per-character `<span>`s (which breaks contextual Arabic letter joining), never bounce or spin.
6. **Proper RTL & harakat typography.** Every Arabic element carries `dir="rtl"` and `lang="ar"`, `letter-spacing: 0`, `text-transform: none`, and generous `line-height` (`1.9–2.2`) so diacritics never clip.

---

## 3. Islamic architectural vocabulary

**Setting identity:** A sunlit ivory courtyard sanctuary opening onto a walled garden (*chahar bagh*). It is a refined Indo-Islamic / Andalusian residential garden pavilion (*baradari* / *riwaq*), **never** a mosque prayer hall (no *mihrab*, *minbar*, or prayer rows).

| Element | Description | Use | Class |
|---|---|---|---|
| **Mughal Shahjahani cusped arch** | Multi-foil scalloped arch with pointed crown in carved white limestone or lime plaster (*chunam*). | Primary structural frame across `opening`, `couple`, `verse`, and `celebrations`. | [H] |
| **Andalusian polylobed relief** | Low-relief stucco (*yesería*) with scalloped lobes and fine gold hairline inlay. | Secondary arch detailing in card crowns and `rsvp`. | [H] |
| **Jali / Mashrabiya** | Pierced geometric star-lattice screens in carved sage-lacquered cedar or pale stone. | Pilasters in `opening`, `couple` family connector, and light-filtering gobo shadows. | [H] form / [D] sage finish |
| **Chahar bagh & Hauz** | Four-quadrant walled paradise garden divided by narrow marble water rills meeting at an octagonal star fountain basin (*hauz*). | `countdown` sunken courtyard backdrop and `venue` pavilion garden. | [H] |
| **Muqarnas & Shamsa** | Sculpted stalactite vaulting crown (accent) and 8-/12-fold sunburst rosettes (*shamsa*). | `countdown` unit medallions, `couple` monogram seal, and section dividers. | [H] |

---

## 4. Ceremonial and hospitality objects (strictly non-figurative)

| Object | Visual notes | Use | Class |
|---|---|---|---|
| **Rehal & Illuminated Folio** | Carved wooden X-frame book rest or illuminated *sarlawh* manuscript headpiece (no legible Quranic text baked into raster art). | `verse` section architectural crown. | [H] |
| **Nikahnama Scroll & Wax Seal** | Rolled ivory cotton-rag contract tied with sage silk ribbon and stamped with a botanical/geometric wax seal. | `celebrations` Nikkah motif & `rsvp` seal affordance. | [H] / [D] |
| **Carved Star-Relief Plinths & Stone Urns** | Limestone plinths carved with eight-point star relief, stone urns of white roses. Lanterns, fanous, lamps and candles are **banned** (user rule). | `opening` courtyard, `closing` water rill. | [D] |
| **Gulabpash & Attardan** | Slender Mughal rosewater sprinkler and lidded *itr* vessel in brushed brass/silver on a rimmed tray. | `rsvp` hospitality tray header and event motifs. | [H] |
| **Dates & Mlabbas Tray** | Brushed gold-rimmed limestone/brass tray with Medjool dates, sugared almonds and olive sprigs. | Walima / hospitality motif. | [H] custom |

---

## 5. Illumination, geometry and textile craft

- **Manuscript illumination (*tadhhib*):** 8-fold and 12-fold *shamsa* star rosettes, *jadwal* double-hairline gold rules, and *sarlawh* headpieces translated into a hushed champagne-brass (`#B48F55`), antique bronze (`#7E6238`), and sage (`#667538`) register. [H] form / [D] palette
- **Geometric & biomorphic linework:** *Girih* 8-pointed star (*khatam*) interlace and *islimi* / *ataurique* split-palmette vine scrolls — safe for hand-built SVG dividers (`useDrawOnScroll`) and ambient particles because they contain zero sacred script. [H]
- **Subtle South Asian textile whisper:** White-on-ivory *jamdani* (Bengali muslin) and *chikankari* floral-lattice sensibility echoed in sheer silk drapery and fine CSS hairline borders. [H]

---

## 6. Flora and botanical symbolism

| Plant | Notes | Class |
|---|---|---|
| **Olive (*zaytun*)** | Named in Qur'an 95:1 and 24:35 (Ayat an-Nur); symbol of blessed light, peace, and permanence. Primary botanical anchor. | [H] |
| **White Jasmine (*motia* / *yasmin*)** | Fragrant South Asian & Arab bridal blossom used in garlands and hospitality. | [H] |
| **White Garden Rose (*gulab*)** | Connected to rosewater (*gulabpash*) welcome and Mughal garden poetry. | [H] |
| **White Phalaenopsis Orchid & Gypsophila** | Signature florals of the "Sage & Ivory" visual world — cascading white orchids and airy clouds of baby's breath. | [M] / [D] |
| **Silver-dollar Eucalyptus** | Muted celadon-sage foliage pairing naturally with olive branches. | [D] |

---

## 7. Event sequence, programme and guest etiquette

- **Multi-event Celebrations (`celebrations`):** Supports any number of events (`Mehendi`, `Nikkah`, `Walima Reception` in sample data) with dynamic event-motif matching (henna/botanical sprig, Nikahnama scroll/arch, hospitality dates tray/gulabpash) and crafted octagonal/cusped date plaques.
- **Day-of Programme (`programme`):** `16:30 Arrival of Guests` → `17:00 Bride & Groom Entrance` → `17:30 Nikkah Ceremony` → `18:30 Walima Dinner` → `20:30 Dua & Celebration`, rendered along a drawn *tadhhib* & olive-vine vertical spine with halal non-alcoholic icons (archway, double doors, Nikahnama folio, hospitality cloche/dates tray, Dua & Celebration as a rising eight-point star over a rosette).
- **Guest Etiquette & Dress Palette:** Integrated gracefully with `programme` / `rsvp` — respectful unplugged ceremony note, supervision of children, parking note, and formal modest attire swatches (`#F2EFEB` Ivory Silk, `#667538` Olive Sage, `#CBC7B7` Warm Stone, `#C1A37F` Champagne Sand).

---

## 8. Colour palette and typography

### 8.1 Colour tokens

| Role | Hex | Notes |
|---|---|---|
| Primary ground (`bg`) | `#F6F2EA` | Sunlit hand-trowelled ivory lime plaster |
| Deep ivory (`bgDeep`) | `#EDE6D8` | Carved limestone & sunken courtyard stone |
| Elevated card (`bgElevated`) | `#FBF9F4` | Purest sunlit silk-ivory surface |
| Primary sage (`teal` / sage accent) | `#667538` | Olive-sage lacquer from reference palette |
| Deep sage (`sageDeep`) | `#4E5B31` | High-contrast sage for labels & wax seal |
| Antique brass (`gold`) | `#9A7840` | Accessible brushed antique gold for rules & accents |
| Bright champagne gold (`goldBright`) | `#C5A56A` | Gilt highlights & inlaid shamsa rims |
| Deep bronze (`goldDeep`) | `#785C32` | Reference deep bronze for small caps, dates & Bismillah (≥5:1 on ivory) |
| Primary ink (`text`) | `#2F3A27` | Deep olive-umber ink (never stark `#000000`) |
| Soft ink (`textSoft`) | `#46533B` | Secondary headings & parent lines |
| Muted ink (`textMuted`) | `#65705A` | Venue addresses & supporting copy |

### 8.2 Typography (Google Fonts)

- **Latin Display:** `Cormorant Garamond` (300, 400, 500, 600 + italic) — sculptural high-contrast serif for couple names, section titles, and poetic translations.
- **Inscriptional / Monogram:** `Cinzel` (400, 500) — architectural small-caps tracking for dates, monogram letters (`H & F`), and plaque headers.
- **Arabic Scripture & Phrases:** `Amiri` (400, 700) — classical Bulaq-tradition Naskh supporting full Quranic *harakat* for Bismillah, *In shaa Allah*, Surah An-Naba 78:8, Surah Ar-Rum 30:21, and the closing dua.
- **Body / Form UI:** `Plus Jakarta Sans` (300, 400, 500) — crisp, calm legibility for venue logistics, programme times, guest notes, and RSVP controls.

---

## 9. Elements to strictly avoid

1. **Strict aniconism:** Zero human figures, faces, silhouettes, couple illustrations, hands, birds (no doves/peacocks/bulbuls), butterflies, or animals anywhere in raster assets or SVG sprites.
2. **Zero alcohol / non-Islamic party tropes:** No champagne flutes, clinking wine glasses, cocktail icons, or nightclub imagery in `programme` or `celebrations`.
3. **Zero cross-religious conflation:** No Hindu *kalash*, *diya*, *pheras*, *mangalsutra*, marigold-heavy mandaps, or Christian church crosses/altars.
4. **Zero mosque-liturgical or Ramadan clichés:** No *mihrab* prayer rugs, *minbar* pulpits, or crescent-moon Ramadan clichés.
5. **Zero broken Arabic:** Never apply CSS `letter-spacing`, `uppercase`, or per-character DOM splitting to Arabic text.

---

## 10. Visual hierarchy across all 9 sections

1. **`opening`** — Sunlit sage-jali & cusped-limestone portico opening onto a marble courtyard; monogram `H & F`, Hafsa & Farhan, date, and Surah An-Naba (78:8) set cleanly in the sunlit plaster quiet zone.
2. **`countdown`** — Sunken *chahar bagh* octagonal fountain court backdrop; *"We look forward to celebrating with you · إن شاء الله"* above four custom 12-point *shamsa* brass-and-limestone sundial plaques connected by a drawn geometric rail.
3. **`couple`** — Crowned by a sculpted cusped-stucco & white-orchid valance; Bismillah at top; flexible bride & groom lineage cards with ancestral archway crests, mirrored olive-and-gypsophila corners, and a central *shamsa* wax-monogram knot (`with`) joining the two families.
4. **`verse`** — Dedicated sanctuary medallion framing **Surah Ar-Rum (30:21)** in `Amiri` Arabic, Sahih International translation, and citation under an illuminated *sarlawh* stucco arch headpiece.
5. **`celebrations`** — Dynamic multi-event architectural cards (`Mehendi`, `Nikkah`, `Walima Reception`) with overhanging floral-stucco torans, mirrored corners, octagonal *khatam* date plaques, halal event-type motifs, map links, and `.ics` / Google Calendar actions.
6. **`venue`** — Architectural conservatory & *baradari* pavilion banner for **University Arms Hotel, Cambridge**, paired with a custom 8-point *shamsa* compass-rose cartouche, directions CTA, and bespoke architectural map card.
7. **`programme`** — Day-of order of events along a scroll-drawn *islimi* olive-vine & brass hairline spine with bespoke halal ceremonial icons, followed by curated **Guest Information** notes and tactile **Dress Code** silk-palette medallions (`#F2EFEB`, `#667538`, `#CBC7B7`, `#C1A37F`).
8. **`rsvp`** — Hospitality tray & botanical wax-seal header (*Kindly Respond* by reply-by date) framing calm, tactile limestone-and-brass RSVP fields (no generic glassmorphism).
9. **`closing`** — Golden-hour limestone arch & *chahar bagh* water-rill scene (urns and hedges, no lanterns or candles) with an engineered upper quiet zone for the Sunnah marriage dua, *"May Allah bless our union"*, couple monogram, and date.
