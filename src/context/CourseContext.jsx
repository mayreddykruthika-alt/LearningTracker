import { createContext, useState, useEffect, useContext } from 'react';
import { fetchCoursesFromAPI } from '../services/api';

// Create Context
const CourseContext = createContext();

// Custom hook to use course context
export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within CourseProvider');
  }
  return context;
};

// Provider component
export const CourseProvider = ({ children }) => {
  // State for courses
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  
  // Load courses from localStorage and API when app starts
  useEffect(() => {
    loadInitialData();
  }, []);
  
  const loadInitialData = async () => {
    setLoading(true);
    setApiError(null);
    
    try {
      // Load local courses from localStorage
      const storedCourses = localStorage.getItem('courses');
      let localCourses = [];
      
      if (storedCourses) {
        localCourses = JSON.parse(storedCourses);
      } else {
        // Sample courses if no local data
        const sampleCourses = [
          {
            id: 1,
            name: 'React Basics',
            category: 'Web Development',
            progress: 75,
            status: 'In Progress',
            notes: 'Learning components and props',
            isFromAPI: false
          },
          {
            id: 2,
            name: 'JavaScript Fundamentals',
            category: 'Programming',
            progress: 100,
            status: 'Completed',
            notes: 'Completed all modules',
            isFromAPI: false
          },
          {
            id: 3,
            name: 'SQL Database Design',
            category: 'Database',
            progress: 30,
            status: 'In Progress',
            notes: 'Currently on JOIN operations',
            isFromAPI: false
          }
        ];
        localCourses = sampleCourses;
        localStorage.setItem('courses', JSON.stringify(sampleCourses));
      }
      
      // Fetch courses from API
      try {
        const apiCourses = await fetchCoursesFromAPI();
        // Merge local and API courses
        const allCourses = [...apiCourses, ...localCourses];
        setCourses(allCourses);
      } catch (apiErr) {
        console.warn('API failed, using only local courses:', apiErr);
        setApiError('Failed to load courses from API. Showing local courses only.');
        setCourses(localCourses);
      }
      
    } catch (error) {
      console.error('Error loading initial data:', error);
      setApiError('Error loading data. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };
  
  // Save courses to localStorage whenever they change
  useEffect(() => {
    // Only save local courses (not API courses) to localStorage
    const localCourses = courses.filter(course => !course.isFromAPI);
    if (localCourses.length > 0 || courses.length === 0) {
      localStorage.setItem('courses', JSON.stringify(localCourses));
    }
  }, [courses]);
  
  // Add new course
  const addCourse = (course) => {
    const newCourse = {
      ...course,
      id: Date.now(),
      status: course.progress === 100 ? 'Completed' : 
              course.progress === 0 ? 'Not Started' : 'In Progress',
      isFromAPI: false
    };
    setCourses([...courses, newCourse]);
  };
  
  // Update existing course
  const updateCourse = (id, updatedCourse) => {
    const updatedCourses = courses.map(course => 
      course.id === id ? {
        ...updatedCourse,
        id: id,
        status: updatedCourse.progress === 100 ? 'Completed' : 
                updatedCourse.progress === 0 ? 'Not Started' : 'In Progress',
        isFromAPI: course.isFromAPI || false
      } : course
    );
    setCourses(updatedCourses);
  };
  
  // Delete course
  const deleteCourse = (id) => {
    const courseToDelete = courses.find(c => c.id === id);
    if (courseToDelete?.isFromAPI) {
      alert('API courses are read-only for demonstration.');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(course => course.id !== id));
    }
  };
  
  // Update progress only
  const updateProgress = (id, newProgress) => {
    const courseToUpdate = courses.find(c => c.id === id);
    if (courseToUpdate?.isFromAPI) {
      alert('API courses are read-only. Please add your own course to update progress.');
      return;
    }
    
    const updatedCourses = courses.map(course =>
      course.id === id ? {
        ...course,
        progress: newProgress,
        status: newProgress === 100 ? 'Completed' : 
                newProgress === 0 ? 'Not Started' : 'In Progress'
      } : course
    );
    setCourses(updatedCourses);
  };
  
  // Mark course as completed
  const markAsCompleted = (id) => {
    const courseToUpdate = courses.find(c => c.id === id);
    if (courseToUpdate?.isFromAPI) {
      alert('API courses are read-only. Please add your own course to mark as completed.');
      return;
    }
    updateProgress(id, 100);
  };
  
  // Values to provide to children components
  const value = {
    courses,
    loading,
    apiError,
    addCourse,
    updateCourse,
    deleteCourse,
    updateProgress,
    markAsCompleted
  };
  
  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};