// src/components/LoadingState.jsx

const STEPS = [
  'Running regression model\u2026',
  'Classifying positional role\u2026',
  'Matching playstyle cluster\u2026',
  'Searching nearest neighbors\u2026',
]

export default function LoadingState() {
  return (
    <div className="h-full min-h-[420px] flex flex-col items-center justify-center px-8 dossier-card dossier-card--panel relative overflow-hidden">
      <div
        className="absolute inset-0 bg-pitch-grass bg-cover bg-center"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-paper-deep/92 via-paper/85 to-paper-deep/90"
        aria-hidden="true"
      />
      <div
        className="absolute -right-6 bottom-0 w-48 h-64 bg-footballer-kick bg-cover bg-center opacity-20 pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 perforated opacity-25 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="font-mono text-stamp text-[11px] tracking-widest2 mb-6">PROCESSING FILE</div>
        <div className="flex flex-col gap-3 font-mono text-[12.5px] text-ink-soft">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className="flex items-center gap-2 animate-fadeUp"
              style={{ animationDelay: `${i * 250}ms`, opacity: 0, animationFillMode: 'forwards' }}
            >
              <span className="w-1 h-1 rounded-full bg-stamp" />
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
