import { useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';

const CourseCard = ({ course, showActions = true }) => {
  const navigate = useNavigate();
  const { deleteCourse, markAsCompleted, updateProgress } = useCourses();
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow relative">
      {/* API Badge */}
      {course.isFromAPI && (
        <div className="absolute top-2 right-2">
          <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
            🌐 API
          </span>
        </div>
      )}
      
      {/* Course Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{course.name}</h3>
          <span className="inline-block px-2 py-1 text-xs rounded bg-blue-100 text-blue-800 mt-1">
            {course.category}
          </span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
          {course.status}
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{course.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 rounded-full h-2 transition-all duration-300"
            style={{ width: `${course.progress}%` }}
          />
        </div>
      </div>
      
      {/* Notes */}
      {course.notes && (
        <p className="text-gray-600 text-sm mb-3">{course.notes}</p>
      )}
      
      {/* Actions Buttons */}
      {showActions && !course.isFromAPI && (
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => navigate(`/edit-course/${course.id}`)}
            className="flex-1 bg-amber-400 text-white py-1 px-3 rounded hover:bg-amber-500 transition-colors"
          >
            Edit
          </button>
          
          {course.status !== 'Completed' && (
            <button
              onClick={() => markAsCompleted(course.id)}
              className="flex-1 bg-green-600 text-white py-1 px-3 rounded hover:bg-green-700 transition-colors"
            >
              Complete
            </button>
          )}
          
          <button
            onClick={() => deleteCourse(course.id)}
            className="flex-1 bg-red-600 text-white py-1 px-3 rounded hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      )}
      
      {/* Read-only message for API courses */}
      {course.isFromAPI && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            📖 Read-only course from API
          </p>
        </div>
      )}
      
      {/* Quick progress update for dashboard */}
      {!showActions && !course.isFromAPI && (
        <div className="mt-3">
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={course.progress}
            onChange={(e) => updateProgress(course.id, parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      )}
    </div>
  );
};

export default CourseCard;