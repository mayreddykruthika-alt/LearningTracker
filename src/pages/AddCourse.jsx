import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCourses } from '../context/CourseContext'
import CourseForm from '../components/CourseForm'

export default function AddCourse() {
  const { addCourse } = useCourses()
  const navigate = useNavigate()

  // Show a success message briefly after saving
  const [saved, setSaved] = useState(false)

  function handleSubmit(formData) {
    addCourse(formData)   // save to context + localStorage
    setSaved(true)

    // Redirect to Course History after 1.2 seconds
    setTimeout(() => navigate('/history'), 1200)
  }

  return (
    <div className="page-enter max-w-xl mx-auto">

      {/* ── Heading ───────────────────────────────────────── */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-800">Add New Course</h1>
        <p className="text-slate-500 text-sm mt-1">
          Fill in the details below to start tracking a course.
        </p>
      </div>

      {/* ── Success banner ─────────────────────────────────── */}
      {saved && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm
                        px-4 py-3 rounded-xl flex items-center gap-2">
          ✅ Course added successfully! Redirecting…
        </div>
      )}

      {/* ── Form card ─────────────────────────────────────── */}
      <div className="card">
        <CourseForm onSubmit={handleSubmit} submitLabel="Add Course" />
      </div>
    </div>
  )
}
