import React from 'react'

// ProgressBar component
// Props:
//   value  — number 0-100 (the progress percentage)
//   showLabel — boolean, whether to show "XX%" text (default true)
//   size  — 'sm' | 'md' | 'lg'  (bar height, default 'md')

export default function ProgressBar({ value = 0, showLabel = true, size = 'md' }) {
  // Clamp value between 0 and 100 to avoid visual bugs
  const clamped = Math.min(100, Math.max(0, value))

  // Pick bar color based on progress percentage
  function getBarColor(pct) {
    if (pct === 100) return 'bg-emerald-500'   // green  → completed
    if (pct >= 60)   return 'bg-brand-500'      // blue   → good progress
    if (pct >= 30)   return 'bg-amber-400'      // amber  → moderate
    return 'bg-rose-400'                         // red    → just started
  }

  // Bar height based on size prop
  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }[size] || 'h-2.5'

  return (
    <div className="w-full">
      {/* Percentage label */}
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-slate-500">Progress</span>
          <span className="text-xs font-semibold text-slate-700">{clamped}%</span>
        </div>
      )}

      {/* Track (grey background) */}
      <div className={`w-full bg-slate-100 rounded-full ${heightClass} overflow-hidden`}>
        {/* Fill (animated via CSS) */}
        <div
          className={`${heightClass} rounded-full ${getBarColor(clamped)} progress-fill transition-all duration-500`}
          style={{ '--bar-width': `${clamped}%`, width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
