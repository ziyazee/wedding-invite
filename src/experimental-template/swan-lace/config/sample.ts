import type { WeddingData } from '../core'

export const sampleWedding: WeddingData = {
  couple: {
    groomName: 'Theodore',
    brideName: 'Eleanor',
    groomFullName: 'Theodore Hartley',
    brideFullName: 'Eleanor Whitfield',
    groomFather: 'Mr. Richard Hartley',
    groomMother: 'Mrs. Margaret Hartley',
    brideFather: 'Mr. Edward Whitfield',
    brideMother: 'Mrs. Catherine Whitfield',
    groomParentLabel: 'Son of',
    brideParentLabel: 'Daughter of',
  },
  weddingDate: '2027-06-19T16:00:00',
  heading: 'Together with their families, request the pleasure of your company at the wedding of',
  blessing: 'Two hearts, one story, and a lifetime of afternoons by the water.',
  personalNote:
    'Your presence is the loveliest gift we could ask for. We cannot wait to celebrate with the people we hold dearest.',
  celebrations: [
    {
      id: 'welcome',
      title: 'Welcome Drinks',
      date: '2027-06-18',
      time: '6:30 PM onwards',
      venue: 'The Boathouse',
      address: 'Hartley Park, Windermere Lane, Cumbria',
    },
    {
      id: 'ceremony',
      title: 'The Ceremony',
      date: '2027-06-19',
      time: '4:00 PM',
      venue: 'The Lakeside Terrace',
      address: 'Hartley Park, Windermere Lane, Cumbria',
    },
    {
      id: 'dinner',
      title: 'Dinner & Dancing',
      date: '2027-06-19',
      time: '7:00 PM onwards',
      venue: 'The Grand Orangery',
      address: 'Hartley Park, Windermere Lane, Cumbria',
    },
    {
      id: 'brunch',
      title: 'Farewell Brunch',
      date: '2027-06-20',
      time: '11:00 AM',
      venue: 'The Garden Room',
      address: 'Hartley Park, Windermere Lane, Cumbria',
    },
  ],
}
