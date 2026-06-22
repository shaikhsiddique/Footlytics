// src/components/ComparisonLineup.jsx

function initials(name) {
  return name.split(' ').map((p) => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
}

export default function ComparisonLineup({ players }) {
  if (!players || players.length === 0) {
    return (
      <div className="dossier-card p-5">
        <span className="eyebrow block mb-1">Closest Real-World Matches</span>
        <p className="font-mono text-[12px] text-ink-faint mt-2">
          No comparison data loaded for this position group yet.
        </p>
      </div>
    )
  }

  const [top, ...rest] = players

  return (
    <div className="dossier-card p-5 sm:p-6">
      <div className="flex items-baseline justify-between mb-4">
        <span className="eyebrow">Closest Real-World Matches</span>
        <span className="font-mono text-[10px] text-ink-faint">k-NN &middot; top {players.length}</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 border-2 border-ink/30 rounded-sm p-4 bg-paper-deep relative overflow-hidden">
          <div
            className="absolute inset-0 bg-footballer-kick bg-cover bg-center opacity-[0.12] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative">
          <span className="absolute top-3 right-3 font-mono text-[10px] text-stamp font-bold">
            {top.similarity.toFixed(1)}% MATCH
          </span>
          <div className="w-12 h-12 rounded-sm bg-ink text-paper flex items-center justify-center font-display text-lg mb-3">
            {initials(top.name)}
          </div>
          <div className="font-stencil text-lg font-bold tracking-kit text-ink uppercase leading-tight">
            {top.name}
          </div>
          <div className="font-mono text-[11px] text-ink-faint mt-0.5">{top.team}</div>
          <MatchBar value={top.similarity} highlight />
          </div>
        </div>

        {rest.length > 0 && (
          <div className="flex-1 flex flex-col gap-2">
            {rest.map((p) => (
              <div key={p.name} className="border border-ink/20 rounded-sm px-3 py-2.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-paper-deep border border-ink/25 text-ink-soft flex items-center justify-center font-mono text-[11px] font-bold shrink-0">
                  {initials(p.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-body text-[13px] font-semibold text-ink truncate">{p.name}</div>
                  <div className="font-mono text-[10px] text-ink-faint">{p.team}</div>
                </div>
                <span className="font-mono text-[11px] text-ink-soft shrink-0">{p.similarity.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function MatchBar({ value, highlight }) {
  return (
    <div className="h-1.5 bg-paper-line rounded-full overflow-hidden mt-3">
      <div
        className={`h-full rounded-full transition-all duration-700 ${highlight ? 'bg-stamp' : 'bg-ink-faint'}`}
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  )
}
