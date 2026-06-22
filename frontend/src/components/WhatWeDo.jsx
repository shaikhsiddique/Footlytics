// src/components/WhatWeDo.jsx
//
// Pipeline overview — mirrors backend/app/routers/predict.py + model_registry.py

const STEPS = [
  {
    step: '01',
    title: 'Rating Estimate',
    model: 'SVR Regression',
    metric: 'R² 0.80',
    accent: 'pitch',
    desc: 'Reads 12 per-90 stats — goals, xG, passes, tackles, and more — and outputs a projected player rating on a 4.0–9.5 scale with a confidence band.',
    features: 'goal · xG · passSuccess · tacklePerGame · …',
  },
  {
    step: '02',
    title: 'Positional Read',
    model: 'Extra Trees Classifier',
    metric: '78% accuracy',
    accent: 'stamp',
    desc: 'Classifies the stat line into Forward, Defender, Midfielder, Attacking Mid, or GK using eight positional signal features.',
    features: 'shotsPerGame · clearancePerGame · xGPerNinety · …',
  },
  {
    step: '03',
    title: 'Playstyle Archetype',
    model: 'K-Means Clustering',
    metric: '4 position groups',
    accent: 'gold',
    desc: 'Once a role is assigned, a group-specific cluster model labels the profile — e.g. Elite Poacher, Deep-Lying Playmaker, Ball-Playing Center-Back.',
    features: 'forward · defender · midfielder · attacking_mid',
  },
  {
    step: '04',
    title: 'Closest Matches',
    model: 'k-NN Similarity',
    metric: 'Top 3 players',
    accent: 'pitch',
    desc: 'Searches 1,533 real profiles in the same position group and returns the three nearest neighbors by scaled stat-line distance.',
    features: 'Player Name · Team · similarity %',
  },
]

const accentBorder = {
  pitch: 'border-pitch/40 hover:border-pitch/70',
  stamp: 'border-stamp/40 hover:border-stamp/70',
  gold: 'border-gold/30 hover:border-gold/50',
}

const accentText = {
  pitch: 'text-pitch',
  stamp: 'text-stamp',
  gold: 'text-gold',
}

const accentGlow = {
  pitch: 'shadow-pitch/10',
  stamp: 'shadow-stamp/10',
  gold: 'shadow-gold/10',
}

export default function WhatWeDo() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10 relative z-10" aria-labelledby="what-we-do-heading">
      <div className="dossier-card dossier-card--panel p-5 sm:p-7 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-pitch-grass bg-cover bg-center opacity-[0.06]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-paper-deep/95 via-paper/90 to-paper-deep/92"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
            <div>
              <span className="eyebrow block mb-2">Intelligence Pipeline</span>
              <h2 id="what-we-do-heading" className="font-display text-2xl sm:text-3xl text-ink tracking-tight">
                What we do
              </h2>
              <p className="text-ink-soft text-[13.5px] sm:text-sm mt-2 max-w-xl leading-relaxed">
                One stat line in, one scout dossier out. The FastAPI backend runs four trained models
                in sequence — each step builds on the last.
              </p>
            </div>
            <div className="font-mono text-[10px] text-ink-faint border border-ink/15 rounded-sm px-3 py-2 bg-paper-deep/50 shrink-0">
              POST /predict &middot; 13 input fields
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {STEPS.map((item, i) => (
              <article
                key={item.step}
                className={`group relative p-4 sm:p-5 rounded-sm border bg-paper-deep/50 backdrop-blur-sm transition-all duration-300 hover:bg-paper-deep/70 hover:shadow-lg ${accentBorder[item.accent]} ${accentGlow[item.accent]}`}
              >
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-1/2 -right-2 w-4 h-px bg-ink/20 z-10"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-display text-2xl ${accentText[item.accent]} opacity-90`}>
                    {item.step}
                  </span>
                  <span className="font-mono text-[9px] text-ink-faint uppercase tracking-widest2">
                    {item.metric}
                  </span>
                </div>
                <h3 className="font-stencil text-sm sm:text-base font-bold tracking-kit text-ink uppercase mb-1">
                  {item.title}
                </h3>
                <p className={`font-mono text-[10px] ${accentText[item.accent]} mb-2.5`}>{item.model}</p>
                <p className="text-[12.5px] text-ink-soft leading-relaxed mb-3">{item.desc}</p>
                <p className="font-mono text-[9px] text-ink-faint truncate">{item.features}</p>
              </article>
            ))}
          </div>

          <div className="mt-5 sm:mt-6 pt-4 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="font-mono text-[10px] text-ink-faint">
              Models load at startup &middot; missing models degrade gracefully (503 or omitted fields)
            </p>
            <p className="font-mono text-[10px] text-pitch">
              GET /health &middot; GET /meta/feature-ranges
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
