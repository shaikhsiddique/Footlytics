// src/components/ErrorState.jsx

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center px-8 dossier-card dossier-card--panel relative overflow-hidden">
      <div
        className="absolute inset-0 bg-stadium-aerial bg-cover bg-center opacity-30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-paper-deep/90 via-paper/85 to-paper-deep/92"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-14 h-14 border-2 border-stamp rounded-sm flex items-center justify-center mb-4 -rotate-[8deg] bg-paper/60 backdrop-blur-sm">
          <span className="font-display text-2xl text-stamp">!</span>
        </div>
        <h3 className="font-stencil text-lg font-bold tracking-kit text-ink uppercase mb-2">Report Rejected</h3>
        <p className="text-[13.5px] text-ink-faint max-w-xs leading-relaxed mb-5">{message}</p>
        <button onClick={onRetry} className="btn-ghost">Resubmit</button>
      </div>
    </div>
  )
}
