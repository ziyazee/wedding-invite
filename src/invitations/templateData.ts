import examples from '../data/template-invitations.json'
import type { InvitationData } from './model'

export const templateInvitationData = examples as Record<number, InvitationData>

for (const [id, groom, bride, venue] of [
  [9, 'Muhammed Shafi', 'Ayisha Nasrin', 'Taj Malabar Resort & Spa'],
  [10, 'Shafi', 'Ayisha', 'Taj Malabar Resort & Spa'],
  [11, 'Arjun', 'Priya', 'Umaid Bhawan Palace'],
  [12, 'Adarsh', 'Aastha', 'The Taj Palace'],
  [13, 'Mustafa', 'Zoya', 'Gulmohar Courtyard'],
  [14, 'Zayan', 'Alishba', 'Gulmohar Courtyard'],
] as const) {
  const base = examples[1]
  const address = id === 11 ? 'Jodhpur, Rajasthan' : id === 12 ? 'New Delhi' : id >= 13 ? 'Hyderabad' : 'Kochi, Kerala'
  templateInvitationData[id] = {
    ...base, template: id, groom, bride, venue, address,
    message: 'With the blessings of our families, we invite you to celebrate the beginning of our forever.',
    events: [{ id: 'wedding', title: id === 11 || id === 12 ? 'Wedding Ceremony' : 'Nikkah', date: base.date, time: base.time, venue, address, map: '' }],
  }
}

templateInvitationData[15] = {
  ...examples[1],
  template: 15,
  groom: 'Arjun',
  bride: 'Priya',
  date: '2027-02-14',
  venue: 'Royal Garden Venue',
  address: 'MG Road, Bandra West, Mumbai',
  events: [{
    id: 'wedding', title: 'Wedding Ceremony', date: '2027-02-14', time: '11:00',
    venue: 'Royal Garden Venue', address: 'MG Road, Bandra West, Mumbai', map: '',
  }],
}

templateInvitationData[16] = {
  ...examples[1],
  template: 16,
  groom: 'Navneet',
  bride: 'Jasleen',
  date: '2027-02-14',
  venue: 'Haveli Heritage',
  address: 'GT Road, Amritsar, Punjab',
  events: [{
    id: 'wedding', title: 'Wedding Ceremony', date: '2027-02-14', time: '11:00',
    venue: 'Haveli Heritage', address: 'GT Road, Amritsar, Punjab', map: '',
  }],
}

templateInvitationData[17] = {
  ...examples[1],
  template: 17,
  groom: 'Abu Bakr',
  bride: 'Zaryab',
  date: '2026-11-13',
  venue: 'The Grand Marquee',
  address: 'Hyderabad',
  groomFamily: 'G/o Late Mr. Aslam & S/o Late Mr. Jahangir & Mrs. Khushbakht',
  brideFamily: 'Gd/o Mrs. Kishwar Jahan & D/o Mr. Habib & Mrs. Shamsa',
  message: 'We are both so happy that you will be with us as we begin our life together. Since our engagement, the love and blessings we have received from our families and friends have touched us more deeply than we can say. We would like to thank each of you sincerely for your kindness, your warmth and your prayers. We would be honoured to have you with us at our wedding, and we look forward to celebrating with you.',
  events: [
    { id: 'celebration-1', title: 'Nikkah', date: '2026-11-13', time: '19:00', venue: 'The Grand Marquee', address: 'Hyderabad', map: '' },
    { id: 'celebration-2', title: 'The Walima Reception', date: '2026-11-14', time: '20:00', venue: 'The Serena Gardens', address: 'Hyderabad', map: '' },
  ],
}

templateInvitationData[18] = {
  ...examples[1],
  template: 18,
  groom: 'Arjun',
  bride: 'Meera',
  date: '2027-01-15',
  venue: 'Kumarakom Lake Resort',
  address: 'Kumarakom, Kottayam, Kerala',
  groomFamily: 'Mr. Rajesh Menon\nMrs. Lakshmi Menon',
  brideFamily: 'Mr. Suresh Nair\nMrs. Priya Nair',
  message: 'With the blessings of our families, we invite you to celebrate the beginning of our forever amidst the serene backwaters of Kerala.',
  events: ['Mehendi', 'Wedding Ceremony', 'Reception'].map((title, index) => ({
    id: `celebration-${index + 1}`, title, date: '2027-01-15', time: '11:00',
    venue: 'Kumarakom Lake Resort', address: 'Kumarakom, Kottayam, Kerala', map: '',
  })),
}

templateInvitationData[20] = {
  ...examples[1],
  template: 20,
  groom: 'Arjun',
  bride: 'Meera',
  date: '2027-02-15',
  time: '07:45',
  venue: 'Sree Krishna Temple Auditorium',
  address: 'Guruvayur, Thrissur, Kerala',
  groomFamily: 'Sri. Krishnan Nair\nSmt. Radha Krishnan',
  brideFamily: 'Sri. Gopala Menon\nSmt. Lakshmi Gopal',
  message: 'May the light of the Nilavilakku guide your new home, and every dawn find you together.',
  dressCode: 'Kerala traditional: kasavu mundu and set-saree',
  giftNote: 'Your blessings are the gift.',
  events: [
    { id: 'nischayam', title: 'Nischayam', date: '2027-01-10', time: '11:00', venue: 'Vadakkedathu Tharavad', address: 'Ottapalam, Palakkad, Kerala', map: '' },
    { id: 'mylanchi', title: 'Mylanchi & Haldi', date: '2027-02-14', time: '17:00', venue: 'Menon Residence', address: 'Thrissur, Kerala', map: '' },
    { id: 'vivaham', title: 'Vivaham (Muhurtham)', date: '2027-02-15', time: '07:45', venue: 'Sree Krishna Temple Auditorium', address: 'Guruvayur, Thrissur, Kerala', map: '' },
    { id: 'sadhya', title: 'Sadhya', date: '2027-02-15', time: '11:30', venue: 'Sree Krishna Temple Auditorium', address: 'Guruvayur, Thrissur, Kerala', map: '' },
  ],
}

templateInvitationData[21] = {
  ...examples[1],
  template: 21,
  groom: 'Arjun',
  bride: 'Simran',
  date: '2027-02-14',
  time: '11:00',
  venue: 'Sandhu Haveli',
  address: 'Pind Ghanaur, Patiala, Punjab',
  groomFamily: 'Mr. Rajinder Sandhu\nMrs. Harjeet Sandhu',
  brideFamily: 'Mr. Ashok Khanna\nMrs. Neelam Khanna',
  message: 'Jug jug jeeo. May your home always be full, your fields always golden, and your hearts always together.',
  dressCode: 'Festive Punjabi attire',
  giftNote: 'Your blessings are the gift.',
  events: [
    { id: 'roka', title: 'Roka & Shagun', date: '2027-02-10', time: '11:00', venue: 'Sandhu Haveli', address: 'Pind Ghanaur, Patiala, Punjab', map: '' },
    { id: 'maiyan', title: 'Maiyan & Vatna', date: '2027-02-11', time: '10:00', venue: 'Khanna Residence', address: 'Model Town, Jalandhar, Punjab', map: '' },
    { id: 'mehndi', title: 'Mehndi & Giddha', date: '2027-02-12', time: '16:00', venue: 'The Garden Courtyard', address: 'Model Town, Jalandhar, Punjab', map: '' },
    { id: 'jaago', title: 'Jaago & Sangeet', date: '2027-02-13', time: '20:00', venue: 'Sandhu Haveli', address: 'Pind Ghanaur, Patiala, Punjab', map: '' },
    { id: 'wedding', title: 'Milni & The Wedding Ceremony', date: '2027-02-14', time: '11:00', venue: 'Sandhu Haveli', address: 'Pind Ghanaur, Patiala, Punjab', map: '' },
  ],
}

templateInvitationData[22] = {
  ...examples[1],
  template: 22,
  groom: 'Idris',
  bride: 'Safiya',
  date: '2027-02-13',
  time: '17:30',
  venue: 'The Jasmine Courtyard',
  address: 'Old City, Hyderabad',
  groomFamily: 'Yusuf Mirza\nMariam Mirza',
  brideFamily: 'Ibrahim Rahman\nHana Rahman',
  message: 'May Allah fill our home with kindness and our years together with love.',
  dressCode: 'Festive formal',
  giftNote: 'Your duas are the gift.',
  events: [
    { id: 'mehendi', title: 'Mehendi', date: '2027-02-12', time: '16:00', venue: 'The Rahman Residence', address: 'Banjara Hills, Hyderabad', map: '' },
    { id: 'nikah', title: 'Nikah', date: '2027-02-13', time: '17:30', venue: 'The Jasmine Courtyard', address: 'Old City, Hyderabad', map: '' },
    { id: 'walima', title: 'Walima', date: '2027-02-14', time: '19:00', venue: 'The Garden Pavilion', address: 'Jubilee Hills, Hyderabad', map: '' },
  ],
}

templateInvitationData[23] = {
  ...examples[1],
  template: 23,
  groom: 'Karthik',
  bride: 'Meenakshi',
  date: '2027-02-14',
  time: '07:30',
  venue: 'Sri Meenakshi Kalyana Mandapam',
  address: 'West Masi Street, Madurai, Tamil Nadu',
  groomFamily: 'Thiru. Sundaram\nThirumathi. Valli Sundaram',
  brideFamily: 'Thiru. Arunachalam\nThirumathi. Janaki Arunachalam',
  message: 'May this union be blessed with love, laughter and a lifetime of togetherness.',
  dressCode: 'Traditional silks',
  giftNote: 'Your blessings are the greatest gift.',
  events: [
    { id: 'nichayathartham', title: 'Nichayathartham', date: '2027-02-12', time: '10:30', venue: 'Arunachalam Illam', address: 'Kanadukathan, Karaikudi, Tamil Nadu', map: '' },
    { id: 'reception', title: 'Mappillai Azhaippu & Reception', date: '2027-02-13', time: '18:30', venue: 'Sri Meenakshi Kalyana Mandapam', address: 'West Masi Street, Madurai, Tamil Nadu', map: '' },
    { id: 'muhurtham', title: 'Subha Muhurtham', date: '2027-02-14', time: '07:30', venue: 'Sri Meenakshi Kalyana Mandapam', address: 'West Masi Street, Madurai, Tamil Nadu', map: '' },
  ],
}

templateInvitationData[24] = {
  ...examples[1],
  template: 24,
  groom: 'Zayd',
  bride: 'Hana',
  brideFirst: true,
  date: '2027-12-18',
  time: '13:30',
  venue: 'The Limestone Orangery, Childerley Gardens',
  address: 'Dry Drayton, Cambridge',
  groomFamily: 'Dr. Tariq Al-Mansoor\nMrs. Nadia Al-Mansoor',
  brideFamily: 'Mr. Yusuf Siddiqui\nMrs. Maryam Siddiqui',
  message: 'May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.',
  dressCode: 'In the colours of the garden: olive, ivory and sand',
  giftNote: 'Your duas and your presence are the most treasured gifts.',
  events: [
    { id: 'mehndi', title: 'Mehndi & Garden Tea', date: '2027-12-17', time: '14:30', venue: 'The Drawing Room, Madingley Hall', address: 'Madingley, Cambridge', map: '' },
    { id: 'nikah', title: 'The Nikah Ceremony', date: '2027-12-18', time: '13:30', venue: 'The Limestone Orangery, Childerley Gardens', address: 'Dry Drayton, Cambridge', map: '' },
    { id: 'walima', title: 'Walima Dinner', date: '2027-12-19', time: '18:00', venue: 'The Glasshouse, Barton Manor', address: 'Grantchester Road, Cambridge', map: '' },
  ],
}

templateInvitationData[25] = {
  ...examples[1],
  template: 25,
  groom: 'Ayaan',
  bride: 'Zoya',
  date: '2027-04-17',
  time: '18:00',
  venue: 'The Grand Palace Hall',
  address: 'Agra, Uttar Pradesh',
  groomFamily: 'Mr. Imran Qureshi\nMrs. Nazia Qureshi',
  brideFamily: 'Mr. Farhan Siddiqui\nMrs. Rukhsar Siddiqui',
  message: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
  dressCode: 'Royal festive: emerald, ivory and gold',
  giftNote: 'Your presence and duas are the finest gift.',
  events: [
    { id: 'mehndi', title: 'Mehndi Evening', date: '2027-04-15', time: '16:00', venue: 'The Rose Courtyard', address: 'Agra, Uttar Pradesh', map: '' },
    { id: 'nikah', title: 'The Nikah Ceremony', date: '2027-04-17', time: '18:00', venue: 'The Grand Palace Hall', address: 'Agra, Uttar Pradesh', map: '' },
    { id: 'walima', title: 'Walima Reception', date: '2027-04-18', time: '20:00', venue: 'The Royal Gardens', address: 'Agra, Uttar Pradesh', map: '' },
  ],
}

templateInvitationData[26] = {
  ...examples[1],
  template: 26,
  groom: 'Angad',
  bride: 'Meher',
  date: '2027-02-20',
  time: '10:00',
  venue: 'Gurdwara Sahib & Bagh-e-Anand Lawns',
  address: 'Ajnala Road, Amritsar, Punjab',
  groomFamily: 'S. Harpreet Singh Gill\nSardarni Jaswinder Kaur Gill',
  brideFamily: 'S. Gurmeet Singh Sandhu\nSardarni Paramjit Kaur Sandhu',
  message: 'May Waheguru bless this union with love, humility and a lifetime of togetherness. Chardi Kala.',
  dressCode: 'Festive Punjabi: phulkari and pastels',
  giftNote: 'Your blessings are the greatest gift.',
  events: [
    { id: 'chooda', title: 'Chooda & Kalire', date: '2027-02-19', time: '10:00', venue: 'Sandhu Residence', address: 'Model Town, Amritsar, Punjab', map: '' },
    { id: 'jaggo', title: 'Jaggo & Sangeet', date: '2027-02-19', time: '19:30', venue: 'Bagh-e-Anand Lawns', address: 'Ajnala Road, Amritsar, Punjab', map: '' },
    { id: 'anand-karaj', title: 'Milni & Anand Karaj', date: '2027-02-20', time: '10:00', venue: 'Gurdwara Sahib & Bagh-e-Anand Lawns', address: 'Ajnala Road, Amritsar, Punjab', map: '' },
  ],
}

templateInvitationData[27] = {
  ...examples[1],
  template: 27,
  groom: 'Raghav',
  bride: 'Devika',
  date: '2027-02-12',
  time: '18:15',
  venue: 'The Padma-Sarovar Courtyard, Suryagarh Palace',
  address: 'Lake Pichola Road, Udaipur, Rajasthan',
  groomFamily: 'Shri Harshvardhan Verma\nSmt. Gayatri Verma',
  brideFamily: 'Shri Rajendra Sharma\nSmt. Vasundhara Sharma',
  message: 'May the lamps of this evening light a lifetime of love, dharma and togetherness for the two of them.',
  dressCode: 'Royal Indian: silks and jewel tones',
  giftNote: 'Your presence and blessings are our greatest gift.',
  events: [
    { id: 'haldi-mehendi', title: 'Haldi & Mehendi', date: '2027-02-10', time: '11:00', venue: 'The Champa Bagh Lawns', address: 'Suryagarh Palace, Udaipur', map: '' },
    { id: 'sangeet', title: 'Sangeet Sandhya', date: '2027-02-10', time: '19:30', venue: 'The Durbar Hall', address: 'Suryagarh Palace, Udaipur', map: '' },
    { id: 'vivah', title: 'Baraat, Varmala & Vivah', date: '2027-02-12', time: '18:15', venue: 'The Padma-Sarovar Courtyard', address: 'Suryagarh Palace, Udaipur', map: '' },
  ],
}

templateInvitationData[28] = {
  ...examples[1],
  template: 28,
  groom: 'Aarav',
  bride: 'Kritika',
  date: '2027-11-17',
  time: '18:30',
  venue: 'Rocabella Cliffside Terrace',
  address: 'Imerovigli, Santorini, Greece',
  groomFamily: 'Mr. Sunil Kapoor\nMrs. Sarita Kapoor',
  brideFamily: 'Mr. Rakesh Srivastava\nMrs. Poonam Srivastava',
  message: 'May your days be as bright as island sunlight, and your love as deep as the Aegean.',
  dressCode: 'Island formal: whites, blues and linen',
  giftNote: 'Your presence by the sea is the greatest gift.',
  events: [
    { id: 'welcome', title: 'Aegean Welcome Sundowner', date: '2027-11-15', time: '17:00', venue: 'Caldera Terrace, Canaves Oia', address: 'Oia, Santorini, Greece', map: '' },
    { id: 'sangeet', title: 'Mehendi & Sangeet by the Sea', date: '2027-11-16', time: '16:00', venue: 'Santo Wines Estate', address: 'Pyrgos Kallistis, Santorini, Greece', map: '' },
    { id: 'wedding', title: 'The Wedding Ceremony', date: '2027-11-17', time: '18:30', venue: 'Rocabella Cliffside Terrace', address: 'Imerovigli, Santorini, Greece', map: '' },
  ],
}

templateInvitationData[29] = {
  ...examples[1],
  template: 29,
  groom: 'Sheikh Mohammed Shariq',
  bride: 'Ifra Ayesha',
  date: '2026-12-27',
  time: '11:30',
  offset: '+05:30',
  venue: 'Royal Palace, Ganjimutt',
  address: 'Mangalore',
  groomFamily: 'Mr Sheikh Abdul Samad\nMrs Khurshid Abdul Samad',
  brideFamily: 'Mr Khan Mohammed Siraj',
  message: '',
  dressCode: '',
  giftNote: '',
  events: [
    { id: 'nikah', title: 'Nikah', date: '2026-12-27', time: '11:30', venue: 'Royal Palace, Ganjimutt', address: 'Mangalore', map: '', note: 'Followed by Reception' },
  ],
}

templateInvitationData[30] = {
  ...examples[1],
  template: 30,
  groom: 'Zayan',
  bride: 'Mariyam',
  date: '2027-02-06',
  time: '11:30',
  offset: '+05:30',
  venue: 'Al Noor Convention Hall',
  address: 'Kasaragod, Kerala',
  groomFamily: 'Ibrahim Khalil',
  brideFamily: 'Mohammed Rafeeq',
  message: '',
  dressCode: '',
  giftNote: '',
  events: [
    { id: 'nikah', title: 'Nikah Ceremony', date: '2027-02-06', time: '11:30', venue: 'Al Noor Convention Hall', address: 'Kasaragod, Kerala', map: '' },
    { id: 'reception', title: 'Wedding Reception', date: '2027-02-08', time: '12:00', venue: 'Rose Garden Hall', address: 'Surathkal, Mangaluru', map: '' },
  ],
}

export function invitationExample(templateId: number): InvitationData | undefined {
  return templateInvitationData[templateId]
}

export function storeInvitationExample(
  templateId: number,
  demoData: Record<string, unknown> | null | undefined,
): InvitationData | undefined {
  const base = invitationExample(templateId)
  if (!base) return undefined
  if (!demoData || Object.keys(demoData).length === 0) return base
  return { ...base, ...demoData, template: templateId } as InvitationData
}
