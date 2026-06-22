// src/data/fields.js
//
// Defines every input the SVR rating model + classifier need.
// Grouped for the UI; "key" must match the backend's expected JSON field name exactly.

export const FIELD_GROUPS = [
  {
    id: 'attack',
    label: 'Attacking Output',
    fields: [
      { key: 'goal', label: 'Goals', unit: 'season', min: 0, max: 30, step: 1, default: 4, hint: 'Total goals scored' },
      { key: 'assistTotal', label: 'Assists', unit: 'season', min: 0, max: 20, step: 1, default: 3, hint: 'Total assists' },
      { key: 'shotsPerGame', label: 'Shots', unit: '/ 90', min: 0, max: 6, step: 0.1, default: 1.2, hint: 'Shots per game' },
      { key: 'xG', label: 'Expected Goals (xG)', unit: 'season', min: 0, max: 30, step: 0.1, default: 4.5, hint: 'Total expected goals' },
      { key: 'xGPerNinety', label: 'xG per 90', unit: '/ 90', min: 0, max: 1.2, step: 0.01, default: 0.3, hint: 'Expected goals per 90 minutes' },
    ],
  },
  {
    id: 'creation',
    label: 'Creation & Passing',
    fields: [
      { key: 'keyPassPerGame', label: 'Key Passes', unit: '/ 90', min: 0, max: 4, step: 0.1, default: 0.8, hint: 'Chances created per game' },
      { key: 'dribbleWonPerGame', label: 'Dribbles Won', unit: '/ 90', min: 0, max: 6, step: 0.1, default: 1.0, hint: 'Successful dribbles per game' },
      { key: 'totalPassesPerGame', label: 'Total Passes', unit: '/ 90', min: 0, max: 100, step: 1, default: 25, hint: 'Passes attempted per game' },
      { key: 'passSuccess', label: 'Pass Success', unit: '%', min: 30, max: 100, step: 0.5, default: 82, hint: 'Pass completion rate' },
      { key: 'accurateCrossesPerGame', label: 'Accurate Crosses', unit: '/ 90', min: 0, max: 3, step: 0.05, default: 0.3, hint: 'Completed crosses per game' },
    ],
  },
  {
    id: 'defense',
    label: 'Defensive Work',
    fields: [
      { key: 'tacklePerGame', label: 'Tackles', unit: '/ 90', min: 0, max: 5, step: 0.1, default: 1.3, hint: 'Tackles per game' },
      { key: 'interceptionPerGame', label: 'Interceptions', unit: '/ 90', min: 0, max: 4, step: 0.1, default: 0.6, hint: 'Interceptions per game' },
      { key: 'clearancePerGame', label: 'Clearances', unit: '/ 90', min: 0, max: 8, step: 0.1, default: 0.5, hint: 'Clearances per game' },
      { key: 'offsideGivenPerGame', label: 'Offsides Given', unit: '/ 90', min: 0, max: 1.5, step: 0.05, default: 0.15, hint: 'Times caught offside per game' },
    ],
  },
]

export const ALL_FIELDS = FIELD_GROUPS.flatMap((g) => g.fields)

export const DEFAULT_STATS = ALL_FIELDS.reduce((acc, f) => {
  acc[f.key] = f.default
  return acc
}, {})

// A few real-world presets so the demo feels alive without typing 12 numbers first.
export const PRESETS = [
  {
    label: 'Elite Poacher',
    description: 'High xG, low involvement build-up',
    values: {
      goal: 21, assistTotal: 4, shotsPerGame: 2.8, xG: 20.5, xGPerNinety: 0.62,
      keyPassPerGame: 0.4, dribbleWonPerGame: 0.5, totalPassesPerGame: 14, passSuccess: 76,
      accurateCrossesPerGame: 0.05, tacklePerGame: 0.4, interceptionPerGame: 0.2, clearancePerGame: 0.1, offsideGivenPerGame: 0.25,
    },
  },
  {
    label: 'Deep-Lying Playmaker',
    description: 'High pass volume, controls tempo',
    values: {
      goal: 2, assistTotal: 4, shotsPerGame: 0.8, xG: 1.8, xGPerNinety: 0.06,
      keyPassPerGame: 0.9, dribbleWonPerGame: 0.5, totalPassesPerGame: 68, passSuccess: 91,
      accurateCrossesPerGame: 0.1, tacklePerGame: 1.9, interceptionPerGame: 1.1, clearancePerGame: 0.4, offsideGivenPerGame: 0.02,
    },
  },
  {
    label: 'Attacking Full-Back',
    description: 'High crosses, forward-pressing',
    values: {
      goal: 1, assistTotal: 5, shotsPerGame: 0.6, xG: 0.9, xGPerNinety: 0.04,
      keyPassPerGame: 0.6, dribbleWonPerGame: 0.6, totalPassesPerGame: 38, passSuccess: 81,
      accurateCrossesPerGame: 1.3, tacklePerGame: 2.4, interceptionPerGame: 1.0, clearancePerGame: 2.2, offsideGivenPerGame: 0.01,
    },
  },
  {
    label: 'Creative Forward',
    description: 'Dribble-heavy, chance creator',
    values: {
      goal: 9, assistTotal: 11, shotsPerGame: 2.4, xG: 7.4, xGPerNinety: 0.35,
      keyPassPerGame: 2.7, dribbleWonPerGame: 1.9, totalPassesPerGame: 35.4, passSuccess: 78,
      accurateCrossesPerGame: 0.4, tacklePerGame: 1.3, interceptionPerGame: 0.5, clearancePerGame: 0.1, offsideGivenPerGame: 0.18,
    },
  },
]
