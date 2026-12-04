export interface Organizer {
  short: string
  sub: string
}

export interface EventTrack {
  id: 'devspark' | 'pitchspark'
  day: string
  date: string
  name: string
  subtitle: string
  teamSize: string
  fee: string
  feeNote: string
  perks: string
  highlights: string[]
}

export interface ComboPass {
  title: string
  events: string
  price: string
  originalPrice: string
  savings: string
  note: string
}

export interface ScheduleSlot {
  time: string
  title: string
  desc: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface Coordinator {
  name: string
  phone: string
  tel: string
}

export interface RubricCriterion {
  name: string
  marks: number
  eval: string
}

export interface JudgingReview {
  id: string
  title: string
  total: number
  description: string
  criteria: RubricCriterion[]
}

export interface HackathonFormat {
  id: string
  badge: string
  title: string
  summary: string
  prizes: string
  steps: string[]
}

export interface PitchRound {
  id: string
  tab: string
  title: string
  total: number
  outcome: string
  criteria: RubricCriterion[]
}
