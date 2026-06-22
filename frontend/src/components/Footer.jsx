// src/components/Footer.jsx

export default function Footer() {
  return (
    <footer className="border-t border-ink/20 mt-16 relative z-10 overflow-hidden">
      <div
        className="absolute inset-0 bg-stadium-night bg-cover bg-[center_60%] opacity-25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-paper-deep via-paper/90 to-paper/80"
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 relative">
        <span className="font-mono text-[10.5px] text-ink-faint">
          1,533-player dataset &middot; regression + classification + clustering + similarity search
        </span>
        <span className="font-mono text-[10.5px] text-ink-faint">SCOUT &middot; FORM 4&ndash;A</span>
      </div>
    </footer>
  )
}
