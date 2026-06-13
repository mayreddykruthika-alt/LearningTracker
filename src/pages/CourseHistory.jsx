import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCourses } from '../context/CourseContext'
import CourseCard from '../components/CourseCard'
import { CATEGORIES } from '../components/CourseForm'

export default function CourseHistory() {
  const { courses } = useCourses()

  // Search query state
  const [search, setSearch] = useState('')

  // Category filter state; 'All' means no filter
  const [selectedCategory, setSelectedCategory] = useState('All')

  // ── Filter logic ─────────────────────────────────────────
  const filtered = courses.filter(course => {
    // Does the course name or notes match the search text?
    const matchesSearch =
      course.name.toLowerCase().includes(search.toLowerCase()) ||
      course.notes.toLowerCase().includes(search.toLowerCase())

    // Does it match the selected category?
    const matchesCategory =
      selectedCategory === 'All' || course.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="page-enter space-y-6">

      {/* ── Heading ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-800">Course History</h1>
          <p className="text-slate-500 text-sm mt-1">
            {courses.length} course{courses.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link to="/add" className="btn-primary text-sm">
          + Add Course
        </Link>
      </div>

      {/* ── Search & Filter bar ─────────────────────────── */}
      <div className="card flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <input
          type="text"
          className="form-input sm:flex-1"
          placeholder="🔍  Search by course name or notes…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* Category filter */}
        <select
          className="form-input sm:w-48"
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* ── Results ─────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-slate-500 text-sm">
            {courses.length === 0
              ? 'No courses yet. Add one to get started!'
              : 'No courses match your search or filter.'}
          </p>
          {courses.length === 0 && (
            <Link to="/add" className="btn-primary inline-block mt-4">Add Course</Link>
          )}
        </div>
      ) : (
        <>
          {/* Result count */}
          <p className="text-xs text-slate-400">
            Showing {filtered.length} of {courses.length} course{courses.length !== 1 ? 's' : ''}
          </p>

          {/* Course cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
