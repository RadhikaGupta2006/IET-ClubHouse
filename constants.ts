
import { Club, Event, ChatMessage, Role, Review, AnalyticsData } from './types';

export const CLUBS: Club[] = [
  {
    id: 'gdgoc',
    name: 'GDGoC',
    icon: '🧑‍💻',
    tagline: 'Empowering future tech leaders.',
    description: 'Google Developers Group on Campus (GDGoC) is a community of student developers interested in Google developer technologies. We host workshops, tech talks, and hackathons to help students learn, build, and connect.',
    gallery: [
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&q=80',
      'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&q=80',
    ]
  },
  {
    id: 'goonj',
    name: 'Goonj',
    icon: '🎤',
    tagline: 'Expressing voices, uniting hearts.',
    description: 'Goonj is the official singing club of IET DAVV. We provide a platform for budding singers and musicians to showcase their talent. From open mics to inter-college competitions, we celebrate the power of music.',
    gallery: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    ]
  },
  {
    id: 'rudra',
    name: 'RUDRA',
    icon: '💃',
    tagline: 'Unleashing talent, energizing campus.',
    description: 'RUDRA, the dance club, is where passion for dance comes alive. We explore various dance forms, conduct workshops, and organize electrifying performances that add a vibrant spark to campus life.',
    gallery: [
      'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1522163182-352799165d57?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1516641662588-4a66a1a424b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    ]
  },
];

export const EVENTS: Event[] = [
  {
    id: 'evt1',
    clubId: 'gdgoc',
    title: 'Hack-a-Week Bootcamp',
    date: new Date('2025-11-10T10:00:00'),
    description: 'Learn to build Fullstack applications from scratch in this hands-on bootcamp. No prior experience required!'
  },
  {
    id: 'evt2',
    clubId: 'goonj',
    title: 'Monsoon Melodies Open Mic',
    date: new Date('2024-08-14T18:30:00'),
    description: 'Calling all singers and songwriters! Share your original compositions or favorite covers and show your vibe.'
  },
  {
    id: 'evt3',
    clubId: 'rudra',
    title: 'Dance Fusion Fest',
    date: new Date('2024-09-21T17:00:00'),
    description: 'Witness an explosion of talent as group and solo performers battle it out. All styles collide!'
  },
  {
    id: 'evt4',
    clubId: 'gdgoc',
    title: 'Intro to Gemini API',
    date: new Date('2025-12-01T14:00:00'),
    description: 'Explore the future of AI with Google\'s Gemini API. A beginner-friendly workshop on building intelligent apps.',
    photoUrl: 'https://example.com/gemini_workshop.jpg',
    pdfUrl: 'https://example.com/gemini_api_slides.pdf',
    linkUrl: 'https://ai.google.dev/docs'
  }
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  // GDGoC Messages
  { id: 'msg1', clubId: 'gdgoc', author: 'Club Admin', authorRole: Role.ADMIN, message: 'Welcome everyone! The "Hack-a-Week Bootcamp" sign-ups are now live for November 10, 2025. Make sure to RSVP!', timestamp: new Date(new Date().getTime() - 1000 * 60 * 60 * 2), isPinned: true },
  { id: 'msg2', clubId: 'gdgoc', author: 'Aarav', authorRole: Role.STUDENT, message: 'Awesome! Super excited for this. Is there a prerequisite?', timestamp: new Date(new Date().getTime() - 1000 * 60 * 55) },
  { id: 'msg3', clubId: 'gdgoc', author: 'Club Admin', authorRole: Role.ADMIN, message: 'Great question! No prerequisites. It\'s beginner-friendly. We\'ll cover everything from scratch.', timestamp: new Date(new Date().getTime() - 1000 * 60 * 50) },
  
  // Goonj Messages
  { id: 'msg4', clubId: 'goonj', author: 'Club Admin', authorRole: Role.ADMIN, message: 'Hey music lovers! Who remembers "Monsoon Melodies"? We have some great new events coming up this winter!', timestamp: new Date(new Date().getTime() - 1000 * 60 * 120), isPinned: true },
  { id: 'msg5', clubId: 'goonj', author: 'Priya', authorRole: Role.STUDENT, message: 'That was such a fun event! Can\'t wait for more.', timestamp: new Date(new Date().getTime() - 1000 * 60 * 110) },
  { id: 'msg6', clubId: 'goonj', author: 'Club Admin', authorRole: Role.ADMIN, message: 'Stay tuned for announcements!', timestamp: new Date(new Date().getTime() - 1000 * 60 * 105) },
  
  // RUDRA Messages
  { id: 'msg7', clubId: 'rudra', author: 'Club Admin', authorRole: Role.ADMIN, message: 'Great job to everyone at the Dance Fusion Fest! We\'re planning our next big event for early next year.', timestamp: new Date(new Date().getTime() - 1000 * 60 * 180) },
  { id: 'msg8', clubId: 'rudra', author: 'Rohan', authorRole: Role.STUDENT, message: 'Looking forward to it!', timestamp: new Date(new Date().getTime() - 1000 * 60 * 170) },
];

export const INITIAL_REVIEWS: Review[] = [
  // Reviews for Monsoon Melodies
  { id: 'rev1', eventId: 'evt2', author: 'Priya', rating: 5, comment: 'Absolutely amazing performances! The vibe was incredible. Can\'t wait for the next one.', timestamp: new Date('2024-08-14T21:00:00') },
  { id: 'rev2', eventId: 'evt2', author: 'Rohan', rating: 4, comment: 'Great event, well organized. Some sound issues at the start but fixed quickly.', timestamp: new Date('2024-08-14T21:30:00') },
  
  // Reviews for Dance Fusion Fest
  { id: 'rev3', eventId: 'evt3', author: 'Aarav', rating: 5, comment: 'Mind-blowing talent on display! The energy was off the charts. RUDRA rocks!', timestamp: new Date('2024-09-21T20:00:00') },
  { id: 'rev4', eventId: 'evt3', author: 'Admin', rating: 5, comment: 'So proud of all the performers. You guys were fantastic!', timestamp: new Date('2024-09-21T20:15:00') },
  { id: 'rev5', eventId: 'evt3', author: 'Sneha', rating: 4, comment: 'Loved the variety of dance styles.', timestamp: new Date('2024-09-21T20:30:00') },
];

export const MOCK_ANALYTICS_DATA: Record<string, AnalyticsData> = {
  gdgoc: {
    rsvpTrends: [
      { month: 'Jun', rsvps: 65 }, { month: 'Jul', rsvps: 80 }, { month: 'Aug', rsvps: 110 },
      { month: 'Sep', rsvps: 95 }, { month: 'Oct', rsvps: 130 }, { month: 'Nov', rsvps: 150 },
    ],
    topEvents: [
      { title: 'Intro to Web Dev', rsvps: 142 },
      { title: 'Android Study Jam', rsvps: 118 },
      { title: 'Cloud Workshop', rsvps: 95 },
    ],
    attendanceRate: 82,
    activeMembers: [
      { name: 'Aarav', rsvps: 5 }, { name: 'Rohan', rsvps: 4 }, { name: 'Priya', rsvps: 4 },
      { name: 'Sneha', rsvps: 3 }, { name: 'Vikram', rsvps: 3 }
    ],
  },
  goonj: {
    rsvpTrends: [
      { month: 'Jun', rsvps: 40 }, { month: 'Jul', rsvps: 55 }, { month: 'Aug', rsvps: 90 },
      { month: 'Sep', rsvps: 70 }, { month: 'Oct', rsvps: 85 }, { month: 'Nov', rsvps: 100 },
    ],
    topEvents: [
      { title: 'Monsoon Melodies', rsvps: 98 },
      { title: 'Acoustic Night', rsvps: 75 },
      { title: 'Karaoke Battle', rsvps: 68 },
    ],
    attendanceRate: 91,
    activeMembers: [
      { name: 'Priya', rsvps: 6 }, { name: 'Anjali', rsvps: 5 }, { name: 'Sameer', rsvps: 5 },
      { name: 'Aarav', rsvps: 3 }, { name: 'Rohan', rsvps: 3 }
    ],
  },
  rudra: {
    rsvpTrends: [
      { month: 'Jun', rsvps: 80 }, { month: 'Jul', rsvps: 75 }, { month: 'Aug', rsvps: 100 },
      { month: 'Sep', rsvps: 120 }, { month: 'Oct', rsvps: 110 }, { month: 'Nov', rsvps: 140 },
    ],
    topEvents: [
      { title: 'Dance Fusion Fest', rsvps: 135 },
      { title: 'Hip Hop Workshop', rsvps: 105 },
      { title: 'Flash Mob Auditions', rsvps: 92 },
    ],
    attendanceRate: 78,
    activeMembers: [
      { name: 'Rohan', rsvps: 7 }, { name: 'Sneha', rsvps: 6 }, { name: 'Aarav', rsvps: 4 },
      { name: 'Priya', rsvps: 3 }, { name: 'Kavya', rsvps: 3 }
    ],
  },
};
