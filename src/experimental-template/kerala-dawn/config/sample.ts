import type { WeddingData } from '../core'

/* Two Kerala Hindu ancestral houses (tharavad / mana). Event ids and titles match the four
   ceremonial still-lifes in sections/celebrations (nischayam, mylanchi, vivaham, sadhya). */
export const sampleWedding: WeddingData = {
  invocation: 'ഹരിഃ ശ്രീ ഗണപതയേ നമഃ',
  couple: {
    groomName: 'Arjun',
    brideName: 'Meera',
    groomFullName: 'Arjun Krishnan Nair',
    brideFullName: 'Meera Lakshmi Menon',
    groomFather: 'Sri. Krishnan Kutty Nair',
    groomMother: 'Smt. Radha Devi Nair',
    brideFather: 'Sri. Gopala Menon',
    brideMother: 'Smt. Saraswathi Amma Menon',
    groomParentLabel: 'Son of',
    brideParentLabel: 'Daughter of',
    groomPlace: 'Vadakkedathu Tharavadu, Punkunnam, Thrissur',
    bridePlace: 'Thekkedathu Kovilakam, Tripunithura, Ernakulam',
  },
  weddingDate: '2027-02-15T07:45:00',
  heading:
    'Before the sacred flame of the Nilavilakku and with the blessings of our elders and family deities, we invite you to celebrate the auspicious Vivaham of our children',
  blessing:
    'As the morning sun rises over the still backwaters and emerald fields, may every dawn of their shared life shine with grace, harmony, and unfailing abundance.',
  personalNote:
    'A warm welcome awaits you on our poomukham with fragrant mulla, sandalwood, and the joyous rhythm of nadaswaram as two families unite as one.',
  celebrations: [
    {
      id: 'nischayam',
      title: 'Subha Nischayam',
      date: '2027-02-13',
      time: '5:30 PM onwards',
      startsAt: '2027-02-13T17:30',
      endsAt: '2027-02-13T20:30',
      venue: 'Vadakkedathu Tharavadu Poomukham',
      address: 'Punkunnam Temple Road, Thrissur, Kerala',
      description:
        'Exchange of auspicious horoscopes (kurippu) beside the lit nilavilakku and overflowing nirapara, followed by evening tea and sweets.',
    },
    {
      id: 'mylanchi',
      title: 'Mylanchi & Thiruvathira Sandhya',
      date: '2027-02-14',
      time: '6:00 PM onwards',
      startsAt: '2027-02-14T18:00',
      endsAt: '2027-02-14T21:30',
      venue: 'Thekkedathu Courtyard Pavilion',
      address: 'Statue Junction, Tripunithura, Ernakulam',
      description:
        'An intimate lamp-lit dusk of herbal mylanchi, mulla garlands, kasavu bangles, and graceful Thiruvathiraikali around the brass vilakku.',
    },
    {
      id: 'vivaham',
      title: 'Thiruvivaham (Muhurtham)',
      date: '2027-02-15',
      time: '7:45 AM — 8:30 AM (Meena Rasi Muhurtham)',
      startsAt: '2027-02-15T07:45',
      endsAt: '2027-02-15T10:00',
      venue: 'Sri Poornathrayeesa Mandapam',
      address: 'East Nada, Tripunithura, Kochi, Kerala',
      description:
        'Tying of the sacred aalila thali, gifting of the kasavu pudava, and exchange of thulasi-mulla garlands to the auspicious ketti melam.',
    },
    {
      id: 'sadhya',
      title: 'Elayila Sadhya & Dawn Reception',
      date: '2027-02-15',
      time: '11:30 AM onwards',
      startsAt: '2027-02-15T11:30',
      endsAt: '2027-02-15T15:00',
      venue: 'Bolgatty Backwater Heritage Hall',
      address: 'Mulavukad Island, Marine Drive, Kochi, Kerala',
      description:
        'A traditional twenty-six-course vegetarian wedding Sadhya served on fresh emerald banana leaves with warm palada payasam.',
    },
  ],
}
