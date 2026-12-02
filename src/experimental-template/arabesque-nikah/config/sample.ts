import type { WeddingData } from '../core'

export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Idris', brideName: 'Safiya',
    groomFullName: 'Idris Mirza', brideFullName: 'Safiya Rahman',
    groomFather: 'Yusuf Mirza', groomMother: 'Mariam Mirza',
    brideFather: 'Ibrahim Rahman', brideMother: 'Hana Rahman',
  },
  weddingDate: '2027-02-13T17:30:00+05:30',
  heading: 'With the blessings of Allah and our families, we invite you to our Nikah.',
  blessing: 'May Allah fill our home with kindness and our years together with love.',
  personalNote: 'We have saved you a place at our table.',
  celebrations: [
    { id: 'mehendi', title: 'Mehendi', date: '2027-02-12', time: '4:00 PM', venue: 'The Rahman Residence', address: 'Banjara Hills, Hyderabad' },
    { id: 'nikah', title: 'Nikah', date: '2027-02-13', time: '5:30 PM', venue: 'The Jasmine Courtyard', address: 'Old City, Hyderabad' },
    { id: 'walima', title: 'Walima', date: '2027-02-14', time: '7:00 PM', venue: 'The Garden Pavilion', address: 'Jubilee Hills, Hyderabad' },
  ],
}
