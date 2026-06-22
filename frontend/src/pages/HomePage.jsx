import Hero from '../components/Hero'
import WhatWeDo from '../components/WhatWeDo'
import StatForm from '../components/StatForm'
import ScoutReport from '../components/ScoutReport'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { usePrediction } from '../hooks/usePrediction'

export default function HomePage() {
  const { result, status, error, usingFallback, run, reset } = usePrediction()
  const showResults = status !== 'idle'
  const isIdle = status === 'idle'

  return (
    <>
      <Hero showPlayerGallery={isIdle} />
      <WhatWeDo />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 w-full flex-1 relative z-10">
        <div
          className={
            showResults
              ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,400px)_1fr] gap-6 items-start'
              : 'flex justify-center'
          }
        >
          <div
            className={`dossier-card dossier-card--form p-5 overflow-hidden w-full ${
              isIdle ? 'max-w-xl lg:sticky lg:top-24' : 'lg:sticky lg:top-24'
            }`}
          >
            <div
              className="absolute -bottom-8 -left-10 w-44 h-56 bg-footballer-kick bg-cover bg-center opacity-[0.14] pointer-events-none hidden sm:block"
              aria-hidden="true"
            />
            <div
              className="absolute top-0 right-0 w-32 h-32 bg-pitch-grass bg-cover bg-center opacity-[0.08] rounded-bl-[4rem] pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center justify-between mb-5">
                <span className="eyebrow">Match Stat Line</span>
                <span className="font-mono text-[10px] text-ink-faint">13 fields</span>
              </div>
              <StatForm onSubmit={run} isLoading={status === 'loading'} />
              {isIdle && (
                <p className="mt-5 pt-4 border-t border-ink/10 text-center text-[12.5px] text-ink-faint leading-relaxed">
                  Fill in the stat line and hit{' '}
                  <span className="text-pitch font-semibold">File Report</span> to unlock the scout dossier.
                </p>
              )}
            </div>
          </div>

          {showResults && (
            <div className="relative min-w-0">
              {status === 'loading' && <LoadingState />}
              {status === 'error' && <ErrorState message={error} onRetry={reset} />}
              {status === 'success' && result && (
                <ScoutReport result={result} usingFallback={usingFallback} />
              )}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
