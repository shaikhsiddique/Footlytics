// src/components/StatForm.jsx
import { useState } from 'react'
import { RotateCcw, ChevronDown } from 'lucide-react'
import { FIELD_GROUPS, DEFAULT_STATS, PRESETS } from '../data/fields'
import StatField from './StatField'

export default function StatForm({ onSubmit, isLoading }) {
  const [stats, setStats] = useState(DEFAULT_STATS)
  const [openGroup, setOpenGroup] = useState('attack')

  const handleChange = (key, val) => {
    setStats((prev) => ({ ...prev, [key]: val }))
  }

  const applyPreset = (preset) => {
    setStats(preset.values)
  }

  const handleReset = () => setStats(DEFAULT_STATS)

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleaned = Object.fromEntries(
      Object.entries(stats).map(([k, v]) => [k, v === '' ? 0 : v])
    )
    onSubmit(cleaned)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <div className="eyebrow mb-3">Reference Profiles &mdash; tap to load</div>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              className="text-left px-3 py-2.5 rounded-sm border border-ink/20
                          hover:border-stamp/50 hover:bg-stamp/5 transition-colors group"
            >
              <div className="text-[12.5px] font-stencil font-bold tracking-kit uppercase text-ink group-hover:text-stamp transition-colors">
                {p.label}
              </div>
              <div className="text-[10.5px] text-ink-faint mt-0.5 leading-snug">{p.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="divider-line" />

      <div className="flex flex-col gap-2.5">
        {FIELD_GROUPS.map((group) => {
          const isOpen = openGroup === group.id
          return (
            <div key={group.id} className="border border-ink/15 rounded-sm overflow-hidden bg-paper">
              <button
                type="button"
                onClick={() => setOpenGroup(isOpen ? null : group.id)}
                className="w-full flex items-center justify-between px-4 py-3"
              >
                <span className="eyebrow">{group.label}</span>
                <ChevronDown
                  size={14}
                  className={`text-ink-faint transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeUp border-t border-ink/10">
                  {group.fields.map((field) => (
                    <StatField
                      key={field.key}
                      field={field}
                      value={stats[field.key]}
                      onChange={handleChange}
                    />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-3 pt-1">
        <button type="submit" disabled={isLoading} className="btn-primary flex-1">
          {isLoading ? 'Filing Report\u2026' : 'File Scout Report'}
        </button>
        <button type="button" onClick={handleReset} className="btn-ghost" aria-label="Reset to defaults">
          <RotateCcw size={14} />
        </button>
      </div>
    </form>
  )
}
