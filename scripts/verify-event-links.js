/**
 * DEVSPARK '27 — Event Link & Fee Integrity Check (Node.js ESM)
 * Verifies core DevSpark Hackathon configuration constants and registration URLs.
 */

export const EVENT_SANITY_RULES = {
  maxTeamSize: 4,
  devsparkFeeInr: 650,
  prizePoolInr: 50000,
  expectedYear: 2027,
  officialFormHost: 'forms.gle',
  officialWebsiteHost: 'edu.ieee.org',
}

export function calculateTeamFee(memberCount) {
  if (memberCount < 1 || memberCount > EVENT_SANITY_RULES.maxTeamSize) {
    throw new RangeError(`Team size must be between 1 and ${EVENT_SANITY_RULES.maxTeamSize}.`)
  }
  return EVENT_SANITY_RULES.devsparkFeeInr * memberCount
}

export function validateRegistrationUrl(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && parsed.hostname.includes(EVENT_SANITY_RULES.officialFormHost)
  } catch {
    return false
  }
}

export function formatInr(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}/-`
}

if (process.argv.includes('--check')) {
  const sampleTeam = calculateTeamFee(4)
  const formValid = validateRegistrationUrl('https://forms.gle/WowWux2noetE2Lps7')
  console.log('[devspark-27] 4-member hackathon total:', formatInr(sampleTeam))
  console.log('[devspark-27] registration form valid:', formValid)
  if (!formValid || sampleTeam !== 2600) {
    process.exitCode = 1
  }
}
