// src/components/ScoutNote.jsx

const ARCHETYPE_DESCRIPTIONS = {
  'Elite Poacher': 'Maximizes shot quality, minimizes touches outside the box. Built to finish.',
  'Solid Forward': 'Dependable scoring output with moderate build-up involvement.',
  'Fringe Forward': 'Limited sample of attacking output \u2014 rotation or breakout-pending profile.',
  'Ball-Playing Center-Back': 'Anchors play from deep. High pass volume, low risk-taking.',
  'Attacking Full-Back': 'Pushes the width, overlaps into the final third, crosses often.',
  'Rotation Defender': 'Squad cover with a lighter statistical footprint this season.',
  'Deep-Lying Playmaker': 'Dictates tempo from midfield. Combines defensive duty with distribution.',
  'Role Player Midfielder': 'Balanced contributor without a standout statistical edge.',
  'Creative Midfielder': 'Highest creativity figures in the group \u2014 chance creation over defending.',
  'Elite Creative Forward': 'Elite across goals, assists, and creation. A complete attacking weapon.',
  'Solid Attacking Mid': 'Reliable secondary creator and occasional scorer.',
  'Fringe Attacking Mid': 'Lower attacking output relative to peers in this group.',
  Goalkeeper: 'Sole archetype for this position \u2014 shot-stopping and distribution baseline.',
}

export default function ScoutNote({ playstyle }) {
  const note = ARCHETYPE_DESCRIPTIONS[playstyle.label] || 'A distinct statistical profile within its position group.'

  return (
    <div className="relative pl-5 py-3 pr-4 border-l-[3px] border-stamp/70 bg-paper-deep/60 rounded-r-sm overflow-hidden">
      <div
        className="absolute inset-0 bg-pitch-grass bg-cover bg-center opacity-[0.07] pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative">
        <span className="eyebrow block mb-1">Scout's Note</span>
        <p className="font-body text-[14px] text-ink-soft italic leading-relaxed">
          &ldquo;{note}&rdquo;
        </p>
        <span className="font-mono text-[10px] text-ink-faint mt-2 block">
          ref: cluster {playstyle.cluster_id} &middot; {playstyle.group}
        </span>
      </div>
    </div>
  )
}
