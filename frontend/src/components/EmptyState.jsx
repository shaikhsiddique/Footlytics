// src/components/EmptyState.jsx

export default function EmptyState() {
  return (
    <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center px-8 dossier-card dossier-card--panel relative overflow-hidden">
      <div
        className="absolute inset-0 bg-footballer-action bg-cover bg-[center_30%] scale-105"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-paper-deep/88 via-paper/82 to-paper-deep/92"
        aria-hidden="true"
      />
      <div className="absolute inset-0 perforated opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-16 h-20 border-2 border-dashed border-pitch/40 rounded-sm mb-5 flex items-center justify-center bg-paper/60 backdrop-blur-sm overflow-hidden">
          <div
            className="absolute inset-0 bg-pitch-grass bg-cover bg-center opacity-30"
            aria-hidden="true"
          />
          <span className="font-display text-3xl text-ink/50 relative">?</span>
        </div>
        <h3 className="font-stencil text-lg font-bold tracking-kit text-ink uppercase mb-2">
          File Empty
        </h3>
        <p className="text-[13.5px] text-ink-soft max-w-xs leading-relaxed">
          Load a reference profile or fill in a stat line on the left, then file the
          report to see the predicted rating, role, archetype, and player comparisons.
        </p>
      </div>
    </div>
  )
}
