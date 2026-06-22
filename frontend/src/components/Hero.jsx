// src/components/Hero.jsx
import {
  PlayerGalleryStrip,
  PlayerGalleryFloaters,
  PlayerGalleryMobileChips,
} from './PlayerGallery'

export default function Hero({ showPlayerGallery = true }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-4 sm:pb-6 relative z-10">
      {showPlayerGallery && (
        <div className="mb-5 sm:mb-6 relative">
          <PlayerGalleryMobileChips className="mb-4" />
          <div className="dossier-card dossier-card--panel p-4 sm:p-5 relative overflow-hidden">
            <div
              className="absolute inset-0 bg-stadium-night bg-cover bg-center opacity-20"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-br from-paper-deep/90 via-paper/85 to-paper-deep/88"
              aria-hidden="true"
            />
            <PlayerGalleryFloaters />
            <div className="relative z-10">
              <PlayerGalleryStrip />
            </div>
          </div>
        </div>
      )}

      <div className="hero-panel border-2 border-ink/40 rounded-sm p-5 sm:p-7 relative overflow-hidden min-h-[200px] sm:min-h-[240px]">
        {/* Stadium background */}
        <div
          className="absolute inset-0 bg-stadium-aerial bg-cover bg-center scale-105"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-paper-deep/95 via-paper/80 to-paper/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-paper-deep/70 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Footballer accent — right side */}
        <div
          className="absolute -right-4 sm:right-0 bottom-0 top-0 w-[42%] sm:w-[38%] bg-footballer-action bg-cover bg-[center_20%] opacity-90 hidden sm:block"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 bottom-0 top-0 w-[42%] bg-gradient-to-l from-transparent via-paper/40 to-paper-deep/95 hidden sm:block"
          aria-hidden="true"
        />

        <div className="absolute top-3 right-4 font-mono text-[10px] text-ink-faint tracking-widest2 z-10">
          FILE NO. 1533&ndash;A
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
          <div className="max-w-lg">
            <div className="eyebrow mb-2">Player Intelligence Dossier</div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-ink leading-[1.02] text-balance tracking-tight drop-shadow-sm">
              Read the stat line.
              <br />
              <span className="text-stamp">Write the report.</span>
            </h1>
            <p className="text-ink-soft mt-3 text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-md">
              Submit a match stat line below. Four trained models read it in sequence
              &mdash; a rating estimate, a positional read, a tactical archetype, and the
              closest professionals on record.
            </p>
          </div>

          <div className="font-mono text-[10px] sm:text-[10.5px] text-ink-faint leading-relaxed border-l-2 border-pitch/40 pl-3 sm:pl-4 shrink-0 backdrop-blur-sm bg-paper/30 rounded-r-sm py-2 pr-2 sm:pr-3 self-start sm:self-auto">
            <div>SAMPLE SIZE&nbsp;&nbsp;1,533 records</div>
            <div>RATING MODEL&nbsp;&nbsp;SVR, R&sup2; 0.80</div>
            <div>ROLE MODEL&nbsp;&nbsp;Extra Trees, 78% acc.</div>
            <div>STYLE MODEL&nbsp;&nbsp;K-Means, 4 groups</div>
            <div>MATCH MODEL&nbsp;&nbsp;k-NN, top-3</div>
          </div>
        </div>
      </div>
    </div>
  )
}
