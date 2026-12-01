import type { WeddingData } from '../core'

/* Two Malabar houses (veettuperu). Place lines carry the tharavadu and the town. Event ids and
   titles keep the words the celebrations motif matcher listens for (nischayam, mailanchi, nikah, salkaram). */
export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Razin',
    brideName: 'Ayisha',
    groomFullName: 'Razin Ahmed Keyi',
    brideFullName: 'Ayisha Mariyam Ambalath',
    groomFather: 'Mr. Mahmood Keyi',
    groomMother: 'Mrs. Sabeena Mahmood',
    brideFather: 'Mr. Abdul Kareem Ambalath',
    brideMother: 'Mrs. Nafeesa Kareem',
    groomParentLabel: 'Son of',
    brideParentLabel: 'Daughter of',
    groomPlace: 'Keyi Puthiya Purayil, Odathil, Thalassery',
    bridePlace: 'Ambalath Tharavadu, Kuttichira, Kozhikode',
  },
  weddingDate: '2027-12-18T16:30:00',
  heading: 'With the blessings of Almighty Allah and the prayers of our elders, we invite you to the nikah of',
  blessing: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
  personalNote:
    'A seat on our poomukham and a warm glass of sulaimani await you. Join our families with your duas as two coastal homes become one.',
  celebrations: [
    {
      id: 'nischayam',
      title: 'Nischayam & Kurukkalyanam',
      date: '2027-12-14',
      time: '4:30 PM',
      venue: 'Keyi Puthiya Purayil',
      address: 'Odathil Palli Road, Thalassery, Kannur',
      description: 'The elders of both houses gather with duas, dates and warm sulaimani to seal the alliance.',
    },
    {
      id: 'mailanchi',
      title: 'Mailanchi Raavu',
      date: '2027-12-16',
      time: '6:30 PM onwards',
      venue: 'Ambalath Tharavadu Courtyard',
      address: 'Near Mishkal Palli, Kuttichira, Kozhikode',
      description: 'An evening of fresh henna, mulla jasmine and Mappilappattu under the verandah lanterns.',
    },
    {
      id: 'nikah',
      title: 'The Nikah',
      date: '2027-12-18',
      time: '4:30 PM',
      venue: 'Ambalath Tharavadu Pavilion',
      address: 'Kuttichira Tank Road, Kozhikode',
      description: 'The nikah, with the khutbah and a shared dua, as the golden hour settles over Kuttichira.',
    },
    {
      id: 'salkaram',
      title: 'Nikkah Virunnu',
      date: '2027-12-19',
      time: '6:00 PM onwards',
      venue: 'The Kayal Heritage Lawn',
      address: 'Chaliyar Kadavu, Feroke, Kozhikode',
      description: 'A feast of dum biriyani, pathiri and muttamala beside the still backwater.',
    },
  ],
}
