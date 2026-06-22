// src/components/PlayerSilhouette.jsx
//
// Original geometric silhouettes, one stance per position group. Not a photo,
// not a real person — a drafting-table line figure, like the pose diagrams
// in an old coaching manual. This is the dossier's "photo well."

const POSES = {
  Forward: (
    <path d="M100 38c7 0 13 6 13 13s-6 13-13 13-13-6-13-13 6-13 13-13zm-6 28h14l9 8 22-14 7 11-26 19-8 26-4 46h-12l2-44-16-22-19 10-6-12 23-14z" />
  ),
  'Attacking Mid': (
    <path d="M96 36c7 0 13 6 13 13s-6 13-13 13-13-6-13-13 6-13 13-13zm-9 27h16l11 10v22l18 14-6 12-24-17-7-23h-9l-14 20-4 38h-12l3-42 13-22z" />
  ),
  Midfielder: (
    <path d="M100 36c7 0 13 6 13 13s-6 13-13 13-13-6-13-13 6-13 13-13zm-16 30 16-4 16 4 11 18-9 8-9-13-2 18 6 50h-26l5-50-2-18-9 13-9-8z" />
  ),
  Defender: (
    <path d="M100 36c7 0 13 6 13 13s-6 13-13 13-13-6-13-13 6-13 13-13zm-20 30 20-5 20 5 6 14-13 5-6-10-1 16-3 22 3 26h-12l-2-26-3 18-13-4 3-30-9 11-12-7z" />
  ),
  GK: (
    <path d="M100 34c7 0 13 6 13 13s-6 13-13 13-13-6-13-13 6-13 13-13zm-30 28 13-7 17 5 17-5 13 7-4 13-13-5 6 18-2 38h-34l-2-38 6-18-13 5z" />
  ),
}

export default function PlayerSilhouette({ position = 'Midfielder', className = '' }) {
  const pose = POSES[position] || POSES.Midfielder

  return (
    <svg viewBox="0 0 200 200" className={className} fill="currentColor" aria-hidden="true">
      {pose}
    </svg>
  )
}
