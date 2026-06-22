// src/components/ScoutReport.jsx
import PlayerDossier from './PlayerDossier'
import ScoutNote from './ScoutNote'
import ComparisonLineup from './ComparisonLineup'

export default function ScoutReport({ result, usingFallback }) {
  return (
    <div className="flex flex-col gap-4">
      {usingFallback && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-sm bg-stamp/10 border border-stamp/30 font-mono text-[11px] text-stamp">
          <span className="w-1.5 h-1.5 rounded-full bg-stamp shrink-0" />
          Demo mode &mdash; backend not connected, showing simulated output.
        </div>
      )}

      <PlayerDossier result={result} />
      <ScoutNote playstyle={result.playstyle} />
      <ComparisonLineup players={result.similar_players} />
    </div>
  )
}
