import type { WeddingData } from '../core/types'

export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Zayan',
    brideName: 'Inaya',
    groomFullName: 'Zayan Ali Khan',
    brideFullName: 'Inaya Fatima Siddiqui',
    groomFather: 'Janab Arif Ali Khan',
    groomMother: 'Mohtarma Sabiha Khan',
    brideFather: 'Al-Haj Tariq Siddiqui',
    brideMother: 'Begum Nusrat Siddiqui',
    groomParentLabel: 'Noor-e-Nazar of',
    brideParentLabel: 'Dukhtar-e-Nek Akhtar of',
  },
  weddingDate: '2027-02-20T18:30:00',
  heading:
    'With the grace of Allah and the blessings of our elders, we request the honour of your gracious presence at the Aqd-e-Nikah of',
  blessing: 'May Allah bless you both, shower His blessings upon you, and unite you both in goodness.',
  personalNote: 'Aap ki tashreef aawari hamare liye baais-e-masarrat hogi. Your gracious presence will be a source of great joy for us.',
  celebrations: [
    {
      id: 'mehendi',
      title: 'Shukrana & Mehendi',
      date: '2027-02-18',
      time: '5:00 PM onwards',
      venue: 'Siddiqui Residence',
      address: 'Road No. 12, Banjara Hills, Hyderabad',
    },
    {
      id: 'nikah',
      title: 'Aqd-e-Nikah',
      date: '2027-02-20',
      time: '6:30 PM, after Maghrib',
      venue: 'Chowmahalla Palace',
      address: 'Motigalli, Khilwat, Hyderabad',
    },
    {
      id: 'rukhsati',
      title: 'Rukhsati',
      date: '2027-02-20',
      time: '10:00 PM',
      venue: 'Chowmahalla Palace',
      address: 'Motigalli, Khilwat, Hyderabad',
    },
    {
      id: 'walima',
      title: 'Dawat-e-Walima',
      date: '2027-02-22',
      time: '8:00 PM onwards',
      venue: 'Taj Falaknuma Palace',
      address: 'Engine Bowli, Falaknuma, Hyderabad',
      description: 'Hosted by the family of Zayan Ali Khan.',
    },
  ],
}
