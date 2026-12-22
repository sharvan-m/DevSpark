import type {
  Coordinator,
  FaqItem,
  HackathonFormat,
  HackathonPass,
  JudgingReview,
  Organizer,
  ScheduleSlot,
} from '../types/event'

export const EVENT_INFO = {
  title: 'DEVSPARK',
  shortYear: "'27",
  edition: 'E2-27',
  subtitle: 'NATIONAL-LEVEL HACKATHON',
  tagline: ['INNOVATE', 'BUILD', 'TEST', 'IMPACT'],
  department: 'Department of Computer Science and Engineering',
  institution: 'KPR Institute of Engineering and Technology',
  affiliation: 'Autonomous, Affiliated to Anna University',
  dates: '19 & 20 February 2027',
  targetDateISO: '2027-02-19T09:00:00+05:30',
  venue: 'KPRIET, Coimbatore',
  prizePool: '₹30,000/-',
  registerUrl: 'https://forms.gle/WUWCnCtricY7DgnF8',
  websiteUrl: 'https://edu.ieee.org/in-kpriet',
  websiteLabel: 'edu.ieee.org/in-kpriet',
  instagramHandle: '@kprietonline',
  instagramUrl: 'https://instagram.com/kprietonline',
} as const

export const ORGANIZERS: Organizer[] = [
  { short: 'KPRIET', sub: 'Autonomous • Anna University' },
  { short: 'IEEE', sub: 'KPRIET Student Branch' },
  { short: 'IEEE CS', sub: 'KPRIET SBC' },
  { short: 'IEEE CS SYP', sub: 'High Impact Zonal Events' },
]

export const HACKATHON_PASS: HackathonPass = {
  name: "DevSpark'27",
  subtitle: 'National-Level Hackathon',
  dates: '19 & 20 Feb 2027',
  teamSize: 'Maximum 4 Members Per Team',
  feePerParticipant: 650,
  feeDisplay: '₹650',
  feeNote: 'Per Participant',
  perks: 'Includes Lunch, Dinner, Breakfast, Refreshments & T-Shirt',
  highlights: [
    'Select one of five hackathon themes and define your own problem statement',
    'Two structured evaluation checkpoints: Idea & Planning (100 marks) and Prototype (80 marks)',
    'Technical mentorship from IEEE & industry practitioners throughout the build',
    'All-inclusive hospitality: Lunch, Dinner, Breakfast, Refreshments & official Event T-Shirt',
  ],
}

export const SCHEDULE: { day1: ScheduleSlot[]; day2: ScheduleSlot[] } = {
  day1: [
    { time: '08:30 – 09:30', title: 'Registration & Check-In', desc: 'Team verification, welcome kit & official T-Shirt distribution.' },
    { time: '09:30 – 10:15', title: 'Inaugural & Theme Briefing', desc: 'Opening remarks by Dept. of CSE & IEEE CS, five themes & rules overview.' },
    { time: '10:30 – 13:00', title: 'Hackathon Sprint — Phase I', desc: 'Problem statement refinement, system architecture & initial build.' },
    { time: '13:00 – 14:00', title: 'Lunch & Networking', desc: 'Complimentary lunch and refreshments for all participants.' },
    { time: '14:00 – 16:30', title: 'Review 1: Idea & Planning', desc: 'Jury evaluation on relevance, uniqueness, feasibility, architecture & Q&A.' },
    { time: '20:00 – 21:00', title: 'Dinner & Overnight Build', desc: 'Complimentary dinner followed by mentor-guided overnight coding.' },
  ],
  day2: [
    { time: '07:30 – 08:30', title: 'Breakfast & Morning Sprint', desc: 'Complimentary breakfast, final feature integration & testing.' },
    { time: '10:30 – 12:30', title: 'Review 2: Prototype Demo', desc: 'Live working prototype evaluation on fit, UX, tech excellence & scalability.' },
    { time: '12:30 – 13:30', title: 'Lunch & Refreshments', desc: 'Complimentary lunch while final jury scoring is compiled.' },
    { time: '14:00 – 15:30', title: 'Top Team Presentations', desc: 'Finalist walkthroughs and technical Q&A with the judging panel.' },
    { time: '15:30 – 16:30', title: 'Valedictory & Prize Distribution', desc: '₹30,000/- prize pool awards and official IEEE certification.' },
  ],
}

export const FAQS: FaqItem[] = [
  {
    q: 'Who is eligible to participate in DEVSPARK ’27?',
    a: 'Students from any recognized engineering, technology, or science institution across India can participate. Both inter-college and intra-college teams are welcome.',
  },
  {
    q: 'What is the maximum team size?',
    a: 'DevSpark’27 allows a maximum of 4 members per team. Smaller teams (2–3 members) or solo participants are also welcome.',
  },
  {
    q: 'How do problem statements work?',
    a: 'The hackathon features five themes. Your team selects a theme and develops its own original problem statement and working solution under it.',
  },
  {
    q: 'What does the ₹650 registration fee cover?',
    a: 'The ₹650 per participant fee covers full hackathon entry, official participation certificates, mentoring, Lunch, Dinner, Breakfast, Refreshments, and an official Event T-Shirt.',
  },
  {
    q: 'What should participants bring to the venue?',
    a: 'Please bring a valid college ID card, laptops, chargers, and any specific hardware components needed for your prototype.',
  },
]

export const COORDINATORS: { faculty: Coordinator[]; student: Coordinator[] } = {
  faculty: [
    { name: 'Dr Mouthami K', phone: '+91 8838143425', tel: '+918838143425' },
    { name: 'Dr VishnuKumar K', phone: '+91 9894250056', tel: '+919894250056' },
  ],
  student: [
    { name: 'Ms Ramya G', phone: '+91 6383096939', tel: '+916383096939' },
    { name: 'Mr Dheena A', phone: '+91 9384211247', tel: '+919384211247' },
  ],
}

export const DEVSPARK_SPEC: {
  overview: string
  formats: HackathonFormat[]
  reviews: JudgingReview[]
} = {
  overview:
    'The hackathon features five themes. Teams select a theme and develop their own problem statement under it.',
  formats: [
    {
      id: 'format-1',
      badge: 'Format 01',
      title: 'Open Registration',
      summary:
        'Teams register and arrive with their own problem statement, evaluated across two live reviews.',
      prizes: '3 prizes total (1st, 2nd, and 3rd place across all 5 themes)',
      steps: [
        'Announce the five themes and open registration.',
        'Teams choose a theme and prepare their own problem statement.',
        'Conduct Review 1 to evaluate the idea and proposed approach.',
        'Teams build their solutions and present the working prototype in Review 2.',
        'Rank teams across all themes and award 1st, 2nd, and 3rd place overall.',
      ],
    },
    {
      id: 'format-2',
      badge: 'Format 02',
      title: 'Online Shortlisting & 24-Hour Final',
      summary:
        'Teams submit a PPT online and join the official WhatsApp group; shortlisted teams compete in a 24-hour on-campus final.',
      prizes: '3 prizes per theme (15 prizes total across 5 themes)',
      steps: [
        'Announce the five themes and open online registration.',
        'Teams select a theme and submit a PPT explaining problem & solution.',
        'Teams join the official WhatsApp group for updates and announcements.',
        'Faculty review submissions and share the shortlisted teams list.',
        'Shortlisted teams attend the 24-hour hackathon at the college for both reviews.',
      ],
    },
  ],
  reviews: [
    {
      id: 'review-1',
      title: 'Review 1: Idea and Planning',
      total: 100,
      description:
        'Evaluates problem understanding, originality of the idea, feasibility, technical planning, and presentation.',
      criteria: [
        { name: 'Problem Relevance', marks: 20, eval: 'Clarity and importance of the problem; relevance to the selected theme.' },
        { name: 'Innovation Uniqueness', marks: 20, eval: 'Originality of the idea and how it differs from existing approaches.' },
        { name: 'Solution Feasibility', marks: 20, eval: 'Whether the proposed solution is practical and suitable for the problem.' },
        { name: 'Technical Architecture', marks: 20, eval: 'Technology choices, system design, and implementation plan.' },
        { name: 'Presentation Q&A', marks: 20, eval: 'Clarity of presentation, team understanding, and answers to judges.' },
      ],
    },
    {
      id: 'review-2',
      title: 'Review 2: Prototype and Implementation',
      total: 80,
      description:
        'Evaluates the working solution, problem-solution fit, technical quality, user experience, and potential impact.',
      criteria: [
        { name: 'Working Prototype', marks: 25, eval: 'Functionality, completeness, demo readiness, and implementation.' },
        { name: 'Problem-Solution Fit', marks: 20, eval: 'How effectively the solution addresses the identified problem and user need.' },
        { name: 'Technical Excellence', marks: 15, eval: 'Code quality, architecture, AI/tech integration, scalability, and feasibility.' },
        { name: 'User Experience and Design', marks: 10, eval: 'Ease of use, interface, accessibility, and user journey.' },
        { name: 'Impact and Scalability', marks: 10, eval: 'Potential social, economic, or environmental impact and ability to scale.' },
      ],
    },
  ],
}
