import type { WeddingData } from '../core'

export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Aarav',
    brideName: 'Kritika',
    groomFullName: 'Aarav Kapoor',
    brideFullName: 'Kritika Srivastava',
    groomFather: 'Mr. Sunil Kapoor',
    groomMother: 'Mrs. Sarita Kapoor',
    brideFather: 'Mr. Rakesh Srivastava',
    brideMother: 'Mrs. Poonam Srivastava',
    groomParentLabel: 'Son of',
    brideParentLabel: 'Daughter of',
  },
  weddingDate: '2027-11-17T18:30:00',
  heading: 'We joyfully announce the wedding of our children',
  blessing: 'May your days be as bright as island sunlight, and your love as deep as the Aegean.',
  personalNote:
    'Your presence would be the greatest gift we could receive. Come and celebrate with us on the edge of the sea.',
  celebrations: [
    {
      id: 'welcome',
      title: 'Aegean Welcome Sundowner',
      date: '2027-11-15',
      time: '5:00 PM onwards',
      venue: 'Caldera Terrace, Canaves Oia',
      address: 'Oia, Santorini 847 02, Greece',
      description: 'Golden-hour drinks on the cliff edge as the families meet.',
    },
    {
      id: 'sangeet',
      title: 'Mehendi & Sangeet by the Sea',
      date: '2027-11-16',
      time: '4:00 PM onwards',
      venue: 'Santo Wines Estate',
      address: 'Pyrgos Kallistis, Santorini 847 00, Greece',
      description: 'Henna in the afternoon, music and dancing under the lights.',
    },
    {
      id: 'wedding',
      title: 'The Wedding Ceremony',
      date: '2027-11-17',
      time: '6:30 PM',
      venue: 'Rocabella Cliffside Terrace',
      address: 'Imerovigli, Santorini 847 00, Greece',
    },
    {
      id: 'reception',
      title: 'Starlit Caldera Reception',
      date: '2027-11-17',
      time: '8:30 PM onwards',
      venue: 'Le Ciel, Andronis Luxury Suites',
      address: 'Oia, Santorini 847 02, Greece',
    },
  ],
}
