// This file handles all API calls
// Using a realistic educational dataset for courses

const API_BASE_URL = 'https://my-json-server.typicode.com/typicode/demo'; // Placeholder
// But we'll create our own realistic data instead of relying on external APIs

// Educational courses data - Real subjects students actually study
const EDUCATIONAL_COURSES = [
  {
    id: 101,
    name: "Data Structures and Algorithms (DSA)",
    category: "Data Structures",
    progress: 45,
    status: "In Progress",
    notes: "Currently learning about Trees and Graphs",
    isFromAPI: true
  },
  {
    id: 102,
    name: "Object Oriented Programming with Java",
    category: "Programming",
    progress: 80,
    status: "In Progress",
    notes: "Understanding inheritance and polymorphism",
    isFromAPI: true
  },
  {
    id: 103,
    name: "World History: Ancient Civilizations",
    category: "Other",
    progress: 25,
    status: "In Progress",
    notes: "Studying Egyptian and Mesopotamian cultures",
    isFromAPI: true
  },
  {
    id: 104,
    name: "Financial Accounting",
    category: "Other",
    progress: 60,
    status: "In Progress",
    notes: "Learning about balance sheets and ledgers",
    isFromAPI: true
  },
  {
    id: 105,
    name: "Physics: Mechanics",
    category: "Other",
    progress: 90,
    status: "In Progress",
    notes: "Newton's laws of motion",
    isFromAPI: true
  },
  {
    id: 106,
    name: "Organic Chemistry",
    category: "Other",
    progress: 15,
    status: "Not Started",
    notes: "Introduction to carbon compounds",
    isFromAPI: true
  },
  {
    id: 107,
    name: "Machine Learning Fundamentals",
    category: "Artificial Intelligence",
    progress: 55,
    status: "In Progress",
    notes: "Supervised vs Unsupervised learning",
    isFromAPI: true
  },
  {
    id: 108,
    name: "Database Management Systems",
    category: "Database",
    progress: 70,
    status: "In Progress",
    notes: "SQL queries and normalization",
    isFromAPI: true
  },
  {
    id: 109,
    name: "English Literature",
    category: "Other",
    progress: 40,
    status: "In Progress",
    notes: "Shakespeare's plays",
    isFromAPI: true
  },
  {
    id: 110,
    name: "Business Economics",
    category: "Other",
    progress: 20,
    status: "Not Started",
    notes: "Supply and demand curves",
    isFromAPI: true
  }
];

// Fetch courses from API (simulated with realistic educational data)
export const fetchCoursesFromAPI = async () => {
  try {
    // Simulate network delay (like real API call)
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simulate API response
    return EDUCATIONAL_COURSES;
    
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Alternative: If you want to use a real free API with educational content
// You can use JSONPlaceholder but map it to educational subjects
export const fetchCoursesFromRealAPI = async () => {
  try {
    // Using JSONPlaceholder but transforming to educational content
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
    
    if (!response.ok) {
      throw new Error('Failed to fetch from API');
    }
    
    const posts = await response.json();
    
    // Map to educational courses based on post id
    const educationalSubjects = [
      "Data Structures and Algorithms",
      "Web Development with React", 
      "Financial Accounting",
      "World History",
      "Physics: Thermodynamics",
      "Calculus Mathematics",
      "English Grammar",
      "Business Studies",
      "Organic Chemistry",
      "Machine Learning Basics"
    ];
    
    const categories = [
      "Data Structures",
      "Web Development",
      "Other",
      "Other",
      "Other",
      "Other",
      "Other",
      "Other",
      "Other",
      "Artificial Intelligence"
    ];
    
    const apiCourses = posts.map((post, index) => {
      const progress = Math.floor(Math.random() * 101);
      let status = 'Not Started';
      if (progress === 100) status = 'Completed';
      else if (progress > 0) status = 'In Progress';
      
      return {
        id: post.id + 1000,
        name: educationalSubjects[index % educationalSubjects.length],
        category: categories[index % categories.length],
        progress: progress,
        status: status,
        notes: `Course description: ${post.body.substring(0, 80)}...`,
        isFromAPI: true
      };
    });
    
    return apiCourses;
  } catch (error) {
    console.error('Real API Error:', error);
    // Fallback to our educational data
    return EDUCATIONAL_COURSES;
  }
};