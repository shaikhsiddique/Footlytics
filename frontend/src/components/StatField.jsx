// src/components/StatField.jsx

export default function StatField({ field, value, onChange }) {
  return (
    <label className="block group">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-[13px] text-ink font-medium">{field.label}</span>
        <span className="font-mono text-[10px] text-ink-faint">{field.unit}</span>
      </div>
      <input
        type="number"
        inputMode="decimal"
        step={field.step}
        min={field.min}
        max={field.max}
        value={value}
        onChange={(e) => onChange(field.key, e.target.value === '' ? '' : Number(e.target.value))}
        placeholder={String(field.default)}
        className="stat-input"
        aria-describedby={`${field.key}-hint`}
      />
      <span id={`${field.key}-hint`} className="block mt-1 text-[10.5px] text-ink-faint/80 group-focus-within:text-ink-faint transition-colors">
        {field.hint}
      </span>
    </label>
  )
}
