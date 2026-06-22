// src/components/PlayerGallery.jsx
//
// Featured + floating player portraits for the idle / hero state.
// Images live in /public/images/players/

const FEATURED = [
  { name: 'Vinícius', img: '/images/players/vinicius.jpg', team: 'ARG / MIA' },
  { name: 'Salah', img: '/images/players/salah.jpg', team: 'POR / ALN' },
  { name: 'Neymar', img: '/images/players/neymar.jpg', team: 'BRA / ALH' },
  { name: 'Lamine Yamal', img: '/images/players/yamal.jpg', team: 'ESP / BAR' },
  { name: 'Mbappé', img: '/images/players/mbappe.jpg', team: 'FRA / RMA' },
  { name: 'Haaland', img: '/images/players/haaland.jpg', team: 'NOR / MCI' },
]

const FLOATERS = [
  
 
]

const SIZE = {
  xs: 'w-9 h-9 sm:w-10 sm:h-10',
  sm: 'w-11 h-11 sm:w-12 sm:h-12',
  md: 'w-12 h-12 sm:w-14 sm:h-14',
}

function PlayerAvatar({ player, className = '', size = 'featured' }) {
  const sizeClass =
    size === 'featured'
      ? 'w-[88px] sm:w-full aspect-[3/4] shrink-0'
      : SIZE[player.size] || SIZE.sm

  return (
    <div className={`group relative ${className}`}>
      <div
        className={`${sizeClass} rounded-sm overflow-hidden border-2 border-ink/25 bg-paper-deep shadow-lg shadow-black/40 transition-all duration-300 group-hover:scale-105 group-hover:border-pitch/50 group-hover:shadow-pitch/20`}
      >
        <img
          src={player.img}
          alt={player.name}
          className="w-full h-full object-cover object-top"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/footballer-action.jpg'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper-deep/90 via-transparent to-transparent opacity-80" />
      </div>
      {size === 'featured' && (
        <div className="absolute bottom-0 inset-x-0 px-1.5 py-1.5 sm:px-2 sm:py-2">
          <div className="font-stencil text-[10px] sm:text-xs font-bold tracking-kit text-ink uppercase leading-none">
            {player.name}
          </div>
          <div className="font-mono text-[7px] sm:text-[9px] text-ink-faint mt-0.5 truncate">{player.team}</div>
        </div>
      )}
      {size === 'floater' && (
        <span className="sr-only">{player.name}</span>
      )}
    </div>
  )
}

export function PlayerGalleryStrip({ className = '' }) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
        <span className="eyebrow">Elite Reference Pool</span>
        <span className="font-mono text-[9px] sm:text-[10px] text-ink-faint shrink-0">
          Messi &middot; Ronaldo &middot; Neymar &middot; Lamine Yamal &hellip;
        </span>
      </div>

      {/* Mobile: horizontal scroll */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory scrollbar-none sm:hidden">
        {FEATURED.map((player) => (
          <PlayerAvatar key={player.name} player={player} size="featured" className="snap-start" />
        ))}
      </div>

      {/* Tablet+ */}
      <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {FEATURED.map((player) => (
          <PlayerAvatar key={player.name} player={player} size="featured" />
        ))}
      </div>
    </div>
  )
}

export function PlayerGalleryFloaters() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block" aria-hidden="true">
      {FLOATERS.map((player) => (
        <div
          key={`${player.name}-${player.pos}`}
          className={`absolute ${player.pos} animate-fadeUp opacity-0`}
          style={{ animationDelay: player.delay, animationFillMode: 'forwards' }}
        >
          <div
            className="animate-float"
            style={{ animationDelay: player.delay, transform: `rotate(${player.rotate})` }}
          >
            <PlayerAvatar
              player={player}
              size="floater"
              className="opacity-85 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export function PlayerGalleryMobileChips({ className = '' }) {
  const chips = [...FEATURED, { name: 'Salah', img: '/images/players/salah.jpg', team: 'EGY' }]

  return (
    <div className={`lg:hidden ${className}`}>
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none snap-x snap-mandatory">
        {chips.map((player) => (
          <div
            key={player.name}
            className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-paper/75 backdrop-blur-md border border-ink/15 shadow-md shrink-0 snap-start"
          >
            <img
              src={player.img}
              alt={player.name}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover object-top border border-pitch/30"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = '/images/footballer-action.jpg'
              }}
            />
            <span className="font-stencil text-[10px] sm:text-[11px] font-bold tracking-kit text-ink uppercase whitespace-nowrap">
              {player.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
