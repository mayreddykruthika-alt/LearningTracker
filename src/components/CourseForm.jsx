import React, { useState } from 'react'

// Available category and status options (single source of truth)
export const CATEGORIES = [
  'Programming',
  'Database',
  'Web Development',
  'Data Structures',
  'Artificial Intelligence',
  'Other',
]

export const STATUSES = ['Not Started', 'In Progress', 'Completed']

// Default empty form state
const emptyForm = {
  name:     '',
  category: 'Programming',
  progress: 0,
  status:   'Not Started',
  notes:    '',
}

// CourseForm component
// Props:
//   initialData — pre-fill for edit mode (optional)
//   onSubmit    — called with form data when user saves
//   submitLabel — button text e.g. "Add Course" or "Save Changes"

export default function CourseForm({ initialData = {}, onSubmit, submitLabel = 'Save' }) {
  // Merge defaults with any initial data (edit mode)
  const [form, setForm] = useState({ ...emptyForm, ...initialData })
  const [errors, setErrors] = useState({})

  // Generic change handler — works for all input/select/textarea
  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'progress' ? Number(value) : value,
    }))
    // Clear error as user types
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  // Simple validation before submit
  function validate() {
    const newErrors = {}
    if (!form.name.trim())           newErrors.name = 'Course name is required.'
    if (form.progress < 0 || form.progress > 100)
                                     newErrors.progress = 'Progress must be 0–100.'
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>

      {/* Course Name */}
      <div>
        <label className="form-label" htmlFor="name">Course Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          className={`form-input ${errors.name ? 'border-red-400' : ''}`}
          placeholder="e.g. React Fundamentals"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      {/* Category */}
      <div>
        <label className="form-label" htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          className="form-input"
          value={form.category}
          onChange={handleChange}
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Progress Percentage */}
      <div>
        <label className="form-label" htmlFor="progress">
          Progress: <span className="text-brand-600 font-semibold">{form.progress}%</span>
        </label>
        <input
          id="progress"
          name="progress"
          type="range"
          min="0"
          max="100"
          step="5"
          className="w-full accent-brand-600 cursor-pointer"
          value={form.progress}
          onChange={handleChange}
        />
        <div className="flex justify-between text-xs text-slate-400 mt-0.5">
          <span>0%</span><span>50%</span><span>100%</span>
        </div>
        {errors.progress && <p className="text-xs text-red-500 mt-1">{errors.progress}</p>}
      </div>

      {/* Status */}
      <div>
        <label className="form-label" htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          className="form-input"
          value={form.status}
          onChange={handleChange}
        >
          {STATUSES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Notes */}
      <div>
        <label className="form-label" htmlFor="notes">Notes (optional)</label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          className="form-input resize-none"
          placeholder="Any remarks about this course..."
          value={form.notes}
          onChange={handleChange}
        />
      </div>

      {/* Submit button */}
      <button type="submit" className="btn-primary w-full">
        {submitLabel}
      </button>
    </form>
  )
}
