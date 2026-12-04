import type {
  ComboPass,
  Coordinator,
  EventTrack,
  FaqItem,
  HackathonFormat,
  JudgingReview,
  Organizer,
  PitchRound,
  ScheduleSlot,
} from '../types/event'

export const EVENT_INFO = {
  title: 'DEVSPARK',
  shortYear: "'27",
  edition: 'E2-27',
  subtitle: 'NATIONAL-LEVEL INNOVATION EVENT',
  tagline: ['INNOVATE', 'BUILD', 'PITCH', 'IMPACT'],
  department: 'Department of Computer Science and Engineering',
  institution: 'KPR Institute of Engineering and Technology',
  affiliation: 'Autonomous, Affiliated to Anna University',
  dates: '24 & 25 September 2027',
  targetDateISO: '2027-09-24T09:00:00+05:30',
  venue: 'KPRIET, Coimbatore',
  prizePool: '₹50,000/-',
  registerUrl: 'https://forms.gle/WowWux2noetE2Lps7',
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

export const TRACKS: EventTrack[] = [
  {
    id: 'devspark',
    day: 'Day 01',
    date: '24 Sept 2027',
    name: "DevSpark'27",
    subtitle: 'National-Level Hackathon',
    teamSize: 'Maximum 4 Members Per Team',
    fee: '₹650',
    feeNote: 'Per Participant',
    perks: 'Includes Lunch & Refreshments',
    highlights: [
      'Full-day problem-solving and working prototype sprint',
      'Technical mentorship from IEEE & industry practitioners',
      'Live product demonstration and jury evaluation',
    ],
  },
  {
    id: 'pitchspark',
    day: 'Day 02',
    date: '25 Sept 2027',
    name: "PitchSpark'27",
    subtitle: 'Startup Pitch + IPR / Patent Innovation Challenge',
    teamSize: 'Maximum 4 Members Per Team',
    fee: '₹500',
    feeNote: 'Per Participant',
    perks: 'Includes Lunch & Refreshments',
    highlights: [
      'Pitch startup concepts, business models & market viability',
      'IPR & patentability evaluation with innovation mentors',
      'Present novel hardware or software IP to the jury panel',
    ],
  },
]

export const COMBO_PASS: ComboPass = {
  title: 'Combo Registration',
  events: "DevSpark'27 + PitchSpark'27",
  price: '₹900/-',
  originalPrice: '₹1,150/-',
  savings: 'Save ₹250 per participant',
  note: 'Full two-day access to both the Day 1 Hackathon and Day 2 Startup Pitch + IPR Challenge, including lunch & refreshments on both days.',
}

export const SCHEDULE: { day1: ScheduleSlot[]; day2: ScheduleSlot[] } = {
  day1: [
    { time: '08:30 – 09:30', title: 'Registration & Check-In', desc: 'Team verification, welcome kit distribution & workspace setup.' },
    { time: '09:30 – 10:15', title: 'Inaugural & Track Briefing', desc: 'Opening remarks by Dept. of CSE & IEEE CS, rules overview.' },
    { time: '10:30 – 13:00', title: 'Hackathon Sprint — Phase I', desc: 'Architecture planning, core implementation & initial build.' },
    { time: '13:00 – 14:00', title: 'Lunch & Networking', desc: 'Complimentary lunch and refreshments for all participants.' },
    { time: '14:00 – 16:00', title: 'Mentoring & Final Build', desc: 'Mentor checkpoints, integration & demo readiness.' },
    { time: '16:00 – 17:30', title: 'Final Jury Evaluation', desc: 'Live prototype walkthroughs and Q&A with the judging panel.' },
  ],
  day2: [
    { time: '08:45 – 09:30', title: 'PitchSpark Check-In', desc: 'Pitch deck submission and presentation slot assignment.' },
    { time: '09:30 – 10:30', title: 'IPR & Patent Innovation Briefing', desc: 'Keynote session and evaluation rubric for IP & startups.' },
    { time: '10:30 – 13:00', title: 'Pitch & IPR Evaluation — Round 1', desc: 'Panel presentations on novelty, IP strength & market fit.' },
    { time: '13:00 – 14:00', title: 'Lunch & Refreshments', desc: 'Complimentary lunch and founder networking.' },
    { time: '14:00 – 16:00', title: 'Grand Finale Pitches', desc: 'Shortlisted teams present before the final jury panel.' },
    { time: '16:15 – 17:15', title: 'Valedictory & Prize Distribution', desc: '₹50,000/- prize pool awards and official certification.' },
  ],
}

export const FAQS: FaqItem[] = [
  {
    q: 'Who is eligible to participate in DEVSPARK ’27?',
    a: 'Students from any recognized engineering, technology, or science institution across India can participate. Both inter-college and intra-college teams are welcome.',
  },
  {
    q: 'What is the maximum team size?',
    a: 'Both DevSpark’27 (Day 1) and PitchSpark’27 (Day 2) allow a maximum of 4 members per team. Smaller teams (2–3 members) or solo participants are also welcome.',
  },
  {
    q: 'What does the registration fee cover?',
    a: 'Your fee (₹650 for Day 1, ₹500 for Day 2, or ₹900 for the Combo) includes event entry, official participation certificates, and lunch & refreshments on the respective event day(s).',
  },
  {
    q: 'Can we register for both events together?',
    a: 'Yes. The Combo Registration covers both DevSpark’27 and PitchSpark’27 at ₹900/- per participant instead of ₹1,150/-.',
  },
  {
    q: 'What should participants bring to the venue?',
    a: 'Please bring a valid college ID card, laptops, chargers, and any specific hardware components needed for your prototype or demonstration.',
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

export const PITCHSPARK_SPEC: {
  overview: string
  paths: { badge: string; title: string; flow: string; note: string }[]
  rounds: PitchRound[]
} = {
  overview:
    'A three-round pitch event taking student ideas and early-stage startups from selection, through publication or IP support, to startup funding support.',
  paths: [
    {
      badge: 'Path A · All Students',
      title: 'Idea Teams (3 Rounds)',
      flow: 'Round 1 (Selection) → Round 2 (Publication / IP Support) → Round 3 (Funding Support)',
      note: 'Open to all students. Teams pitch their idea in Round 1 and advance through shortlisting.',
    },
    {
      badge: 'Path B · Early-Stage Startups',
      title: 'Direct Entry at Round 2',
      flow: 'IP Verification → Round 2 (Publication / IP Support) → Round 3 (Funding Support)',
      note: 'Skip Round 1 by submitting proof of IP position (filing records, ownership docs, or prior-art search) before Round 2.',
    },
  ],
  rounds: [
    {
      id: 'round-1',
      tab: 'Round 1 · Selection',
      title: 'Round 1: Selection',
      total: 100,
      outcome: 'Shortlisted teams advance to Round 2 (no prizes awarded in Round 1).',
      criteria: [
        { name: 'Problem Relevance', marks: 20, eval: 'Clarity and importance of the problem; relevance to users, industry, or society.' },
        { name: 'Innovation Uniqueness', marks: 20, eval: 'Originality of the idea and differentiation from existing products.' },
        { name: 'Solution Feasibility', marks: 20, eval: 'Whether the proposed solution is practical, achievable, and suitable.' },
        { name: 'Market and Startup Potential', marks: 20, eval: 'Target users, market need, early business model, and venture potential.' },
        { name: 'Presentation Q&A', marks: 20, eval: 'Clarity of the pitch, team understanding, and responses to judges.' },
      ],
    },
    {
      id: 'round-2',
      tab: 'Round 2 · IP & Publication',
      title: 'Round 2: Publication or IP Support',
      total: 100,
      outcome: 'Highest scorers receive publication or IP support; top startups advance to Round 3.',
      criteria: [
        { name: 'Originality and Novelty', marks: 25, eval: 'Novelty of the idea, technique, or product, and degree of inventive step.' },
        { name: 'Prior-Art and IP Verification', marks: 20, eval: 'Outcome of prior-art and ownership check; absence of conflicting IP/papers.' },
        { name: 'Technical Depth and Documentation', marks: 20, eval: 'Quality of technical write-up, design docs, data, and prototype evidence.' },
        { name: 'Protection or Publication Readiness', marks: 20, eval: 'Suitability for patent, copyright, design/trademark filing, or journal/conference paper.' },
        { name: 'Presentation Q&A', marks: 15, eval: 'Clarity of explanation, IP/research understanding, and review panel Q&A.' },
      ],
    },
    {
      id: 'round-3',
      tab: 'Round 3 · Funding Support',
      title: 'Round 3: Startup Funding Support',
      total: 100,
      outcome: 'Top three startups (1st, 2nd, and 3rd place) receive startup funding support.',
      criteria: [
        { name: 'Business Model and Revenue Plan', marks: 20, eval: 'Clarity of value proposition, revenue streams, pricing, and sustainability.' },
        { name: 'Market Opportunity and Traction', marks: 20, eval: 'Market size, customer validation, pilots, early users, LOIs, or revenue.' },
        { name: 'Product and Prototype Readiness', marks: 20, eval: 'Working product or MVP, technical quality, scalability, and demo readiness.' },
        { name: 'Team and Execution Capability', marks: 15, eval: 'Founder commitment, skills balance, milestones achieved, and roadmap.' },
        { name: 'Financial Plan and Funding Ask', marks: 15, eval: 'Reasonableness of funding request, planned use of funds, and milestones.' },
        { name: 'Impact and Scalability', marks: 10, eval: 'Potential social, economic, or environmental impact and ability to scale.' },
      ],
    },
  ],
}
