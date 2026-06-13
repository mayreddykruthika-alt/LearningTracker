import { useCourses } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';

const Dashboard = () => {
  const { courses, apiError } = useCourses();
  
  // Calculate statistics
  const totalCourses = courses.length;
  const inProgressCourses = courses.filter(c => c.status === 'In Progress').length;
  const completedCourses = courses.filter(c => c.status === 'Completed').length;
  
  // Get recent courses (last 6 added)
  const recentCourses = [...courses]
    .sort((a, b) => b.id - a.id)
    .slice(0, 6);
  
  // Separate API and local courses
  const apiCourses = courses.filter(c => c.isFromAPI);
  const localCourses = courses.filter(c => !c.isFromAPI);
  
  // Summary card component
  const SummaryCard = ({ title, value, color, icon }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );
  
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
      
      {/* API Status Message */}
      {apiError && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-yellow-400">⚠️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">{apiError}</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard 
          title="Total Courses" 
          value={totalCourses} 
          color="text-blue-600"
          icon="📚"
        />
        <SummaryCard 
          title="Courses In Progress" 
          value={inProgressCourses} 
          color="text-yellow-600"
          icon="🚀"
        />
        <SummaryCard 
          title="Completed Courses" 
          value={completedCourses} 
          color="text-green-600"
          icon="✅"
        />
      </div>
      
      {/* Recent Courses */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span>🔄</span> Recent Courses
          <span className="text-sm font-normal text-gray-500">(🌐 = From API, 💾 = Your Course)</span>
        </h3>
        {recentCourses.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500">No courses available.</p>
            <p className="text-gray-500 mt-2">Add your first course to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentCourses.map(course => (
              <div key={course.id} className="relative">
                {course.isFromAPI && (
                  <div className="absolute top-2 right-2 z-10">
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      🌐 API
                    </span>
                  </div>
                )}
                <CourseCard course={course} showActions={!course.isFromAPI} />
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Course Statistics Section */}
      {apiCourses.length > 0 && localCourses.length > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg shadow-md p-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              <div>
                <p className="text-sm text-gray-600">API Courses Available</p>
                <p className="text-2xl font-bold text-purple-600">{apiCourses.length}</p>
                <p className="text-xs text-gray-500">Educational subjects from API</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg shadow-md p-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💾</span>
              <div>
                <p className="text-sm text-gray-600">Your Custom Courses</p>
                <p className="text-2xl font-bold text-green-600">{localCourses.length}</p>
                <p className="text-xs text-gray-500">Saved in your browser</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;