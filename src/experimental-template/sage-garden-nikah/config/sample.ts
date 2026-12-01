import type { WeddingData } from '../core'

export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Farhan',
    brideName: 'Hafsa',
    groomFullName: 'Farhan Salman',
    brideFullName: 'Hafsa Hoque',
    groomFather: 'Mr Imran Salman',
    groomMother: 'Mrs Nadia Salman',
    brideFather: 'Mr Rashid Hoque',
    brideMother: 'Mrs Ayesha Hoque',
    groomParentLabel: 'Son of',
    brideParentLabel: 'Daughter of',
  },
  weddingDate: '2027-12-26T16:30:00',
  heading: 'Mr & Mrs Hoque and Mr & Mrs Salman request the honour of your presence at the Nikkah of their beloved children',
  openingVerse: {
    arabic: 'وَخَلَقْنَـٰكُمْ أَزْوَٰجًا',
    translation: 'And We created you in pairs',
    citation: 'Surah An-Naba · 78:8',
  },
  bismillah: {
    arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ',
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful',
  },
  verse: {
    arabic:
      'وَمِنْ ءَايَـٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation:
      'And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.',
    citation: 'Surah Ar-Rum · 30:21',
  },
  dua: {
    arabic: 'بَارَكَ ٱللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    translation: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
  },
  blessing: 'May Allah bless our union',
  personalNote:
    'Your presence and your du\u2019as are the most precious gifts we could ask for. We look forward to celebrating with you.',
  signOff: 'With love and du\u2019as \u00b7 the Hoque & Salman families',
  celebrations: [
    {
      id: 'mehendi',
      title: 'Mehendi',
      date: '2027-12-24',
      time: '6:00 PM onwards',
      venue: 'The Hoque Residence',
      address: 'Grantchester Meadows, Cambridge CB3 9JL',
      description: 'An evening of henna, music and sweets with the bride\u2019s family.',
    },
    {
      id: 'nikkah',
      title: 'Nikkah',
      date: '2027-12-26',
      time: '4:30 PM',
      startsAt: '2027-12-26T16:30',
      endsAt: '2027-12-26T18:30',
      venue: 'University Arms Hotel',
      address: 'Regent Street, Cambridge CB2 1AD, England',
      description: 'Ijab-o-Qubool, the signing of the Nikahnama and dua.',
    },
    {
      id: 'walima',
      title: 'Walima Reception',
      date: '2027-12-26',
      time: '6:30 PM onwards',
      startsAt: '2027-12-26T18:30',
      endsAt: '2027-12-26T22:30',
      venue: 'University Arms Hotel · Parker\u2019s Ballroom',
      address: 'Regent Street, Cambridge CB2 1AD, England',
      description: 'Dinner and celebration. A halal menu is served throughout.',
    },
  ],
  venue: {
    name: 'University Arms Hotel',
    address: 'Regent Street, Cambridge CB2 1AD, England',
    note: 'Overlooking Parker\u2019s Piece, a short walk from the city centre. Valet parking is available at the Regent Street entrance.',
  },
  programme: [
    { time: '4:30 PM', title: 'Arrival of guests', note: 'Welcome drinks of rose sherbet and mint lemonade', icon: 'arrival' },
    { time: '5:00 PM', title: 'Entrance of the bride & groom', icon: 'entrance' },
    { time: '5:30 PM', title: 'Nikkah ceremony', note: 'Khutbah, Ijab-o-Qubool and the signing of the Nikahnama', icon: 'nikkah' },
    { time: '6:30 PM', title: 'Walima dinner', icon: 'dinner' },
    { time: '8:30 PM', title: 'Dua & celebration', icon: 'dua' },
  ],
  guestNotes: [
    { title: 'An unplugged Nikkah', text: 'We kindly ask that phones are put away during the ceremony. Our photographer will capture every moment.' },
    { title: 'Prayer room', text: 'A quiet room is set aside for Maghrib and Isha, with wudu facilities nearby.' },
    { title: 'Little ones', text: 'Children are warmly welcome. We ask that they stay with their families throughout.' },
  ],
  dressCode: {
    note: 'Formal, modest attire in soft garden tones',
    swatches: [
      { name: 'Ivory silk', hex: '#F2EFEB' },
      { name: 'Olive sage', hex: '#667538' },
      { name: 'Warm stone', hex: '#CBC7B7' },
      { name: 'Champagne sand', hex: '#C1A37F' },
    ],
  },
  rsvpBy: '2027-12-16',
}
