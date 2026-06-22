// src/components/PlayerDossier.jsx
import PlayerSilhouette from './PlayerSilhouette'

const TIER = (value) =>
  value >= 7.6 ? { label: 'World Class', color: '#7C5CFC' } :
  value >= 7.0 ? { label: 'Top Tier', color: '#4C7BFF' } :
  value >= 6.4 ? { label: 'Solid Starter', color: '#93A0C4' } :
  { label: 'Squad Player', color: '#5E6A91' }

const POSITION_CODE = {
  Forward: 'FWD',
  'Attacking Mid': 'AM',
  Midfielder: 'MID',
  Defender: 'DEF',
  GK: 'GK',
}

export default function PlayerDossier({ result }) {
  const { rating, position, playstyle } = result
  const tier = TIER(rating.value)
  const shirtNumber = Math.max(1, Math.min(99, Math.round((rating.value - 5) * 22)))

  return (
    <div className="dossier-card animate-fadeUp">
      <div className="absolute -left-px top-6 bottom-6 w-px border-l border-dashed border-ink/20" />

      <div className="grid grid-cols-[auto_1fr] gap-0">
        <div className="relative w-[148px] sm:w-[180px] border-r border-ink/15 bg-paper-deep overflow-hidden">
          <div
            className="absolute inset-0 bg-footballer-action bg-cover bg-[center_15%] scale-110"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-paper-deep via-paper-deep/70 to-paper-deep/40"
            aria-hidden="true"
          />
          <div className="absolute inset-0 perforated opacity-30" />
          <PlayerSilhouette
            position={position.label}
            className="w-full h-full p-5 text-ink/50 relative mix-blend-screen"
          />
          <div className="absolute bottom-0 inset-x-0 bg-ink/90 text-paper text-center py-1.5">
            <span className="font-stencil text-[11px] tracking-kit font-bold">
              {POSITION_CODE[position.label] || 'PLAYER'}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 relative">
          <div className="flex items-start justify-between mb-1">
            <div>
              <div className="eyebrow mb-1">Scout Report &middot; Predicted Rating</div>
              <h2 className="font-display text-[15px] tracking-kit text-ink-soft uppercase">
                {position.label} Profile
              </h2>
            </div>

            <div
              className="relative -rotate-[8deg] border-[3px] rounded-sm px-3 py-1 animate-stampIn shrink-0"
              style={{ borderColor: tier.color, color: tier.color, boxShadow: `0 0 28px ${tier.color}40` }}
            >
              <span className="font-display text-4xl sm:text-5xl leading-none tabular-nums">
                {rating.value.toFixed(2)}
              </span>
              <div className="text-center font-stencil text-[9px] tracking-kit font-bold mt-0.5">
                {tier.label}
              </div>
            </div>
          </div>

          <div className="divider-line my-4" />

          <div className="flex items-center gap-4 mb-4">
            <div className="font-display text-3xl text-ink-faint leading-none tabular-nums">
              &#8470;{shirtNumber}
            </div>
            <div className="min-w-0">
              <div className="eyebrow mb-0.5">Playstyle Archetype</div>
              <div className="font-stencil text-base font-bold tracking-kit text-ink uppercase truncate">
                {playstyle.label}
              </div>
            </div>
          </div>

          {position.probabilities && (
            <RoleScale probabilities={position.probabilities} active={position.label} />
          )}

          {rating.confidence_band && (
            <div className="font-mono text-[10.5px] text-ink-faint mt-3">
              projected range {rating.confidence_band[0].toFixed(2)}&ndash;{rating.confidence_band[1].toFixed(2)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function RoleScale({ probabilities, active }) {
  const entries = Object.entries(probabilities).sort((a, b) => b[1] - a[1])
  return (
    <div>
      <div className="eyebrow mb-2">Positional Read</div>
      <div className="flex items-end gap-3 h-14">
        {entries.map(([label, p]) => {
          const isActive = label === active
          return (
            <div key={label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <span className={`font-mono text-[10px] ${isActive ? 'text-ink font-bold' : 'text-ink-faint'}`}>
                {Math.round(p * 100)}
              </span>
              <div
                className="w-full rounded-[1px] transition-all duration-700"
                style={{
                  height: `${Math.max(4, p * 100)}%`,
                  background: isActive ? '#4C7BFF' : '#27365A',
                }}
              />
              <span className={`font-stencil text-[9px] tracking-kit uppercase ${isActive ? 'text-ink font-bold' : 'text-ink-faint'}`}>
                {POSITION_CODE[label] || label.slice(0, 3)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
