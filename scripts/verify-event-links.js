/**
 * DEVSPARK '27 — Event Link & Fee Integrity Check (Node.js ESM)
 * Verifies core event configuration constants and registration URLs.
 */

export const EVENT_SANITY_RULES = {
  maxTeamSize: 4,
  devsparkFeeInr: 650,
  pitchsparkFeeInr: 500,
  comboFeeInr: 900,
  prizePoolInr: 50000,
  expectedYear: 2027,
  officialFormHost: 'forms.gle',
  officialWebsiteHost: 'edu.ieee.org',
}

export function calculateTeamFee(track, memberCount) {
  if (memberCount < 1 || memberCount > EVENT_SANITY_RULES.maxTeamSize) {
    throw new RangeError(`Team size must be between 1 and ${EVENT_SANITY_RULES.maxTeamSize}.`)
  }
  const perMember =
    track === 'combo'
      ? EVENT_SANITY_RULES.comboFeeInr
      : track === 'pitchspark'
        ? EVENT_SANITY_RULES.pitchsparkFeeInr
        : EVENT_SANITY_RULES.devsparkFeeInr
  return perMember * memberCount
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
  const sampleCombo = calculateTeamFee('combo', 4)
  const formValid = validateRegistrationUrl('https://forms.gle/WowWux2noetE2Lps7')
  console.log('[devspark-27] 4-member combo total:', formatInr(sampleCombo))
  console.log('[devspark-27] registration form valid:', formValid)
  if (!formValid || sampleCombo !== 3600) {
    process.exitCode = 1
  }
}
