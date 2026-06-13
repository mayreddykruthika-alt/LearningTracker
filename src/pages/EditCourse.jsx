import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useCourses } from '../context/CourseContext'
import CourseForm from '../components/CourseForm'

export default function EditCourse() {
  const { id } = useParams()
  const courseId = Number(id)
  const navigate = useNavigate()
  const { courses, updateCourse } = useCourses()
  const [course, setCourse] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const found = courses.find(item => item.id === courseId)
    setCourse(found || null)
  }, [courses, courseId])

  function handleSubmit(formData) {
    updateCourse(courseId, formData)
    setSaved(true)
    setTimeout(() => navigate('/history'), 900)
  }

  if (!course) {
    return (
      <div className="page-enter max-w-xl mx-auto">
        <div className="card text-center py-12">
          <p className="text-xl font-semibold text-slate-800">Course not found</p>
          <p className="text-slate-500 mt-2">The course may have been removed or the link is invalid.</p>
          <button
            type="button"
            onClick={() => navigate('/history')}
            className="btn-primary mt-6"
          >
            Back to history
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter max-w-xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-800">Edit Course</h1>
        <p className="text-slate-500 text-sm mt-1">
          Update the course details and save changes.
        </p>
      </div>

      {saved && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm
                        px-4 py-3 rounded-xl flex items-center gap-2">
          ✅ Course updated successfully! Redirecting…
        </div>
      )}

      <div className="card">
        <CourseForm
          key={course.id}
          initialData={course}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  )
}
