import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCourses } from '../context/CourseContext'
import ProgressBar from '../components/ProgressBar'

export default function ProgressOverview() {
  const { courses } = useCourses()

  // Sort order: 'desc' = highest first, 'asc' = lowest first
  const [sortOrder, setSortOrder] = useState('desc')

  // Sort courses by progress percentage
  const sorted = [...courses].sort((a, b) =>
    sortOrder === 'desc' ? b.progress - a.progress : a.progress - b.progress
  )

  // Overall average progress (simple average of all courses)
  const avgProgress =
    courses.length > 0
      ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
      : 0

  return (
    <div className="page-enter space-y-6">

      {/* ── Heading ─────────────────────────────────────── */}
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Progress Overview</h1>
        <p className="text-slate-500 text-sm mt-1">
          Visual progress bars for all your courses.
        </p>
      </div>

      {/* ── Overall summary card ─────────────────────────── */}
      {courses.length > 0 && (
        <div className="card bg-gradient-to-r from-brand-600 to-brand-500 text-white">
          <p className="text-sm font-medium opacity-80 mb-1">Overall Average Progress</p>
          <p className="font-display text-4xl font-bold mb-3">{avgProgress}%</p>
          {/* White track with semi-transparent fill for the overall bar */}
          <div className="w-full bg-white/20 rounded-full h-2.5">
            <div
              className="bg-white h-2.5 rounded-full transition-all duration-700"
              style={{ width: `${avgProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* ── Sort control ─────────────────────────────────── */}
      {courses.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{courses.length} course{courses.length !== 1 ? 's' : ''}</p>
          <select
            className="form-input w-44 text-sm"
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="desc">Highest first</option>
            <option value="asc">Lowest first</option>
          </select>
        </div>
      )}

      {/* ── Progress list ─────────────────────────────────── */}
      {sorted.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-slate-500 text-sm mb-4">No courses to display yet.</p>
          <Link to="/add" className="btn-primary inline-block">Add a Course</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map(course => (
            <div key={course.id} className="card">
              {/* Course name + status */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="font-display font-semibold text-slate-800 text-sm">
                  {course.name}
                </h3>
                <span className="text-xs text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                  {course.category}
                </span>
              </div>

              {/* Progress bar */}
              <ProgressBar value={course.progress} size="lg" />

              {/* Status label below bar */}
              <p className="text-xs text-slate-400 mt-2">{course.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
