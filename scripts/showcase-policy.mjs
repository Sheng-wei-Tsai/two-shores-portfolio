// Only reviewed, public, anonymous landing pages are eligible. No discovery from repository metadata.
export const approved = {
  gradland: [/Gradland/i, 3400],
  'ann-hostel-ayutthaya': [/UNIT 2/i, 5000],
  rebuild_motor_studio_ecommerce: [/好發達車業/, 1450],
  'bank-rate-radar': [/Bank Rate Radar/i, 3000],
  'devfolio-advisor': [/Devfolio Advisor/i, 2300],
  learnforge: [/LearnForge/i, 2100],
}

export function checkPage(id, project, board, state) {
  if (
    !Object.hasOwn(approved, id) ||
    !board?.url?.startsWith('https://') ||
    board.url !== project?.links?.live ||
    board.image !== 'boards/' + id + '.webp' ||
    project.image !== id + '.jpg'
  )
    throw Error('unapproved source or asset')
  if (
    state.status !== 200 ||
    state.url !== new URL(board.url).href ||
    !approved[id][0].test(state.title) ||
    state.length < 150 ||
    state.blocked
  )
    throw Error('unexpected page, consent screen, missing media or login')
}

export function changed(previous, next) {
  // Compare downsampled RGB, tolerating compression, small counters and font rasterization.
  if (Math.abs(previous.height / next.height - 1) > 0.04) return true
  let count = 0
  for (let i = 0; i < next.rgb.length; i += 4) {
    if ([0, 1, 2].some((c) => Math.abs(previous.rgb[i + c] - next.rgb[i + c]) > 32)) count++
  }
  return (count * 4) / next.rgb.length >= 0.025
}
