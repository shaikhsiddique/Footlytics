// src/lib/mockPredict.js
//
// Deterministic-ish fake prediction so the UI is fully demoable before the
// real FastAPI backend + pickled models are wired up. Mirrors the EXACT
// response shape documented in src/lib/api.js -> predictPlayer().
//
// Delete this file (and its usage in usePrediction.js) once the real
// backend is live — it's a stand-in only.

const ARCHETYPES = {
  Forward: ['Elite Poacher', 'Solid Forward', 'Fringe Forward'],
  Defender: ['Ball-Playing Center-Back', 'Attacking Full-Back', 'Rotation Defender'],
  Midfielder: ['Deep-Lying Playmaker', 'Role Player Midfielder', 'Creative Midfielder'],
  'Attacking Mid': ['Elite Creative Forward', 'Solid Attacking Mid', 'Fringe Attacking Mid'],
  GK: ['Goalkeeper'],
}

const NAME_BANK = {
  'Elite Poacher': [
    { name: 'Erling Haaland', team: 'Man City' },
    { name: 'Robert Lewandowski', team: 'Barcelona' },
    { name: 'Mateo Retegui', team: 'Atalanta' },
  ],
  'Elite Creative Forward': [
    { name: 'Mohamed Salah', team: 'Liverpool' },
    { name: 'Kylian Mbappé', team: 'Real Madrid' },
    { name: 'Lamine Yamal', team: 'Barcelona' },
  ],
  'Deep-Lying Playmaker': [
    { name: 'Vitinha', team: 'PSG' },
    { name: 'Pedri', team: 'Barcelona' },
    { name: 'Stanislav Lobotka', team: 'Napoli' },
  ],
  'Attacking Full-Back': [
    { name: 'Trent Alexander-Arnold', team: 'Liverpool' },
    { name: 'Pedro Porro', team: 'Tottenham' },
    { name: 'Antonee Robinson', team: 'Fulham' },
  ],
  default: [
    { name: 'Florian Wirtz', team: 'Leverkusen' },
    { name: 'Vinícius Júnior', team: 'Real Madrid' },
    { name: 'Bukayo Saka', team: 'Arsenal' },
  ],
}

function pseudoRandom(seedStr) {
  let h = 0
  for (let i = 0; i < seedStr.length; i++) {
    h = (h << 5) - h + seedStr.charCodeAt(i)
    h |= 0
  }
  return () => {
    h = (h * 9301 + 49297) % 233280
    return h / 233280
  }
}

function classifyPosition(stats) {
  const score = {
    Forward: stats.xG * 1.4 + stats.shotsPerGame * 2 + (stats.offsideGivenPerGame || 0) * 3 - stats.tacklePerGame,
    Defender: stats.tacklePerGame * 2 + stats.clearancePerGame * 1.6 - stats.xG,
    Midfielder: stats.totalPassesPerGame * 0.5 + stats.interceptionPerGame - stats.shotsPerGame,
    'Attacking Mid': stats.keyPassPerGame * 3 + stats.dribbleWonPerGame * 1.5 + stats.assistTotal * 0.5,
  }
  return Object.entries(score).sort((a, b) => b[1] - a[1])[0][0]
}

function estimateRating(stats) {
  const base =
    5.9 +
    stats.goal * 0.045 +
    stats.assistTotal * 0.035 +
    stats.xG * 0.02 +
    stats.passSuccess * 0.006 +
    stats.tacklePerGame * 0.04 +
    stats.clearancePerGame * 0.03 +
    stats.keyPassPerGame * 0.06 -
    Math.random() * 0.05
  return Math.max(5.8, Math.min(8.8, base))
}

export async function mockPredictPlayer(stats) {
  await new Promise((r) => setTimeout(r, 900 + Math.random() * 500))

  const position = classifyPosition(stats)
  const rating = estimateRating(stats)
  const archetypeOptions = ARCHETYPES[position] || ARCHETYPES.Midfielder
  const rand = pseudoRandom(JSON.stringify(stats))

  let archetype
  if (position === 'GK') {
    archetype = 'Goalkeeper'
  } else if (rating > 7.3) {
    archetype = archetypeOptions[0]
  } else {
    const idx = Math.floor(rand() * (archetypeOptions.length - 1)) + 1
    archetype = archetypeOptions[idx] || archetypeOptions[0]
  }

  const pool = NAME_BANK[archetype] || NAME_BANK.default
  const similar = pool.map((p, i) => ({
    name: p.name,
    team: p.team,
    similarity: i === 0 ? Math.round((78 + rand() * 20) * 10) / 10 : Math.round((18 + rand() * 30) * 10) / 10,
    photo_url: null,
  }))

  const groupKey = position.toLowerCase().replace(' ', '_')
  const clusterId = (archetypeOptions.indexOf(archetype) + 1) % archetypeOptions.length

  return {
    rating: {
      value: Math.round(rating * 100) / 100,
      confidence_band: [Math.round((rating - 0.12) * 100) / 100, Math.round((rating + 0.12) * 100) / 100],
    },
    position: {
      label: position,
      probabilities: null,
    },
    playstyle: {
      label: archetype,
      cluster_id: clusterId,
      group: groupKey,
    },
    similar_players: similar,
  }
}
