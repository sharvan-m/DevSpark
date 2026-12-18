export interface Organizer {
  short: string
  sub: string
}

export interface HackathonPass {
  name: string
  subtitle: string
  dates: string
  teamSize: string
  feePerParticipant: number
  feeDisplay: string
  feeNote: string
  perks: string
  highlights: string[]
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
