// src/components/About.jsx

const HIGHLIGHTS = [
  {
    label: 'Dataset',
    value: '1,533',
    detail: 'Players across Europe\'s top 5 leagues — Premier League, La Liga, Serie A, Bundesliga, Ligue 1.',
  },
  {
    label: 'Input',
    value: '13 Stats',
    detail: 'Raw match statistics fed into a four-model pipeline for real-time inference.',
  },
  {
    label: 'Stack',
    value: '4 Models',
    detail: 'SVR · Extra Trees · K-Means · k-NN — regression, classification, clustering, similarity search.',
  },
  {
    label: 'Output',
    value: 'Dossier',
    detail: 'Rating, tactical position, playstyle archetype, and top-3 professional comparisons.',
  },
]

const PARAGRAPHS = [
  'Scout is a football player intelligence system that predicts a player\'s performance rating, tactical position, and playstyle archetype directly from their match statistics.',
  'Built on 1,533 players across Europe\'s top 5 leagues (Premier League, La Liga, Serie A, Bundesliga, Ligue 1), it combines four machine learning models — regression, classification, clustering, and similarity search — into one pipeline.',
  'Given just 13 raw stats, it estimates a rating using an SVR model, classifies the player\'s role with an Extra Trees classifier, identifies their tactical archetype via K-Means clustering, and surfaces the closest real professional comparisons using k-NN similarity search.',
  'The full system is deployed as a web app with a React frontend and FastAPI backend, turning raw statistical output into a scout-style player report.',
  'It demonstrates an end-to-end ML workflow — from data cleaning and feature engineering to model evaluation, deployment, and real-time inference — applied to a genuinely novel sports analytics use case.',
]

export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative z-10"
      aria-labelledby="about-heading"
    >
      <div className="dossier-card relative overflow-hidden">
        <div
          className="absolute inset-0 bg-stadium-aerial bg-cover bg-center opacity-[0.12]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-paper-deep/96 via-paper/92 to-paper-deep/94"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-0">
          <div className="p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-ink/10">
            <span className="eyebrow block mb-2">About Us</span>
            <h1 id="about-heading" className="font-display text-2xl sm:text-3xl text-ink tracking-tight mb-4">
              Football intelligence,<br />
              <span className="text-stamp">built from the stat line.</span>
            </h1>
            <div className="space-y-3 text-[13.5px] sm:text-sm text-ink-soft leading-relaxed">
              {PARAGRAPHS.map((text) => (
                <p key={text.slice(0, 40)}>{text}</p>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 relative">
            <div
              className="absolute -right-6 -bottom-6 w-48 h-48 bg-footballer-action bg-cover bg-center opacity-[0.08] rounded-tl-[3rem] pointer-events-none hidden sm:block"
              aria-hidden="true"
            />

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="p-3 sm:p-4 rounded-sm border border-ink/15 bg-paper-deep/60 backdrop-blur-sm hover:border-pitch/30 transition-colors"
                >
                  <div className="eyebrow mb-1">{item.label}</div>
                  <div className="font-display text-xl sm:text-2xl text-ink tabular-nums">{item.value}</div>
                  <p className="text-[11px] sm:text-[12px] text-ink-faint mt-1.5 leading-snug">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="divider-line mb-4" />

            <div className="font-mono text-[10px] sm:text-[10.5px] text-ink-faint space-y-1.5">
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span>Backend: Python · scikit-learn · pandas · FastAPI</span>
                <span>Frontend: React · Vite · Tailwind</span>
              </div>
              <div>
                Models stored in <span className="text-ink-soft">backend/saved_models/</span>
                {' '}&mdash; trained offline, served at inference time.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
