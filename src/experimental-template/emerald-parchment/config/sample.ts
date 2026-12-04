import type { WeddingData } from '../core'

export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Shafi',
    brideName: 'Ayisha',
    groomFullName: 'Muhammed Shafi',
    brideFullName: 'Ayisha Nasrin',
    groomFather: 'Mr. Abdul Kareem',
    groomMother: 'Mrs. Safiya Kareem',
    brideFather: 'Mr. Abdul Rasheed',
    brideMother: 'Mrs. Rahmath Rasheed',
    groomParentLabel: 'Son of',
    brideParentLabel: 'Daughter of',
  },
  weddingDate: '2027-10-27T11:30:00',
  heading:
    'With the blessings of Allah the Almighty and the duas of our elders, we request the honour of your presence at the Nikah of our children',
  blessing: 'May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.',
  personalNote: 'We look forward to celebrating this blessed day with you, in shā’ Allāh.',
  celebrations: [
    {
      id: 'mylanchi',
      title: 'Mylanchi Night',
      date: '2027-10-26',
      time: '7:00 PM onwards',
      venue: 'Rasheed Manzil',
      address: 'Mattancherry, Kochi, Kerala',
    },
    {
      id: 'nikah',
      title: 'Nikah',
      date: '2027-10-27',
      time: '11:30 AM',
      venue: 'Taj Malabar Resort & Spa',
      address: 'Willingdon Island, Kochi, Kerala',
    },
    {
      id: 'walima',
      title: 'Walima',
      date: '2027-10-28',
      time: '1:00 PM',
      venue: 'Le Méridien Kochi',
      address: 'Maradu, Kochi, Kerala',
    },
  ],
}
