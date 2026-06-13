import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { CourseProvider } from './context/CourseContext'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddCourse from './pages/AddCourse'
import EditCourse from './pages/EditCourse'
import CourseHistory from './pages/CourseHistory'
import ProgressOverview from './pages/ProgressOverview'

export default function App() {
  return (
    // CourseProvider wraps everything so all pages share the same course data
    <CourseProvider>
      <div className="min-h-screen bg-slate-50">
        {/* Persistent top navigation */}
        <Navbar />

        {/* Page content — each Route renders a different page */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <Routes>
            <Route path="/"                 element={<Dashboard />} />
            <Route path="/add"              element={<AddCourse />} />
            <Route path="/edit-course/:id" element={<EditCourse />} />
            <Route path="/history"          element={<CourseHistory />} />
            <Route path="/progress"         element={<ProgressOverview />} />
            {/* Catch-all: redirect unknown paths to Dashboard */}
            <Route path="*"                 element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </CourseProvider>
  )
}
