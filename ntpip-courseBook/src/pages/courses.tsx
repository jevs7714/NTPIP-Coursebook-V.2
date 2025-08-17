import { useNavigate } from 'react-router-dom'
import DashNav from '../navigation/dashNav'
import './courses.css'
import course1Image from '../assets/Course1.png'
import course2Image from '../assets/Course2.png'
import course3Image from '../assets/Bagong-Pilipinas-Logo 3.png'
import course4Image from '../assets/Group 15.png'

const Courses = () => {
  const navigate = useNavigate()

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  // Add navigation to course details
  const handleCourseClick = (courseId: number) => {
    navigate(`/course/${courseId}`)
  }

  // Horizontal scroll functions with smooth scrolling
  const scrollLeft = () => {
    const coursesGrid = document.querySelector('.courses-grid') as HTMLElement
    if (coursesGrid) {
      // Calculate optimal scroll distance based on book width and gap
      const scrollDistance = -(600 + 128) // book width (600px) + gap (8rem = 128px)
      
      coursesGrid.scrollBy({ 
        left: scrollDistance, 
        behavior: 'smooth' 
      })
    }
  }

  const scrollRight = () => {
    const coursesGrid = document.querySelector('.courses-grid') as HTMLElement
    if (coursesGrid) {
      // Calculate optimal scroll distance based on book width and gap
      const scrollDistance = 600 + 128 // book width (600px) + gap (8rem = 128px)
      
      coursesGrid.scrollBy({ 
        left: scrollDistance, 
        behavior: 'smooth' 
      })
    }
  }

  // Enhanced scroll with custom easing
  const smoothScrollTo = (targetScroll: number, duration: number = 1000) => {
    const coursesGrid = document.querySelector('.courses-grid') as HTMLElement
    if (!coursesGrid) return

    const startScroll = coursesGrid.scrollLeft
    const distance = targetScroll - startScroll
    const startTime = performance.now()

    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    }

    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeInOutCubic(progress)

      coursesGrid.scrollLeft = startScroll + distance * easedProgress

      if (progress < 1) {
        requestAnimationFrame(animateScroll)
      }
    }

    requestAnimationFrame(animateScroll)
  }

  // Sample course data - reduced to 4 courses
  const courses = [
    {
      id: 1,
      title: "The DepEd Non-Teaching Personnel",
      description: "Master professional conduct, ethical principles, and educational standards through comprehensive learning modules.",
      category: "Professional Development",
      duration: "8 weeks",
      level: "Intermediate",
      progress: 100,
      status: "completed",
      instructor: "Dr. Maria Santos",
      rating: 4.8,
      students: 245,
      image: course1Image
    },
    {
      id: 2,
      title: "DepEd Citizens Charter 2025",
      description: "Develop essential leadership skills and strategic thinking for educational leadership roles and management.",
      category: "Leadership",
      duration: "10 weeks",
      level: "Advanced",
      progress: 75,
      status: "in-progress",
      instructor: "Prof. Juan Dela Cruz",
      rating: 4.9,
      students: 189,
      image: course2Image
    },
    {
      id: 3,
      title: "Teacher Induction Program",
      description: "Explore cutting-edge digital tools and technologies to enhance learning experiences and engagement.",
      category: "Technology",
      duration: "12 weeks",
      level: "Beginner",
      progress: 0,
      status: "not-started",
      instructor: "Engr. Carlos Mendoza",
      rating: 4.6,
      students: 156,
      image: course3Image
    },
    {
      id: 4,
      title: "NTP Induction Program",
      description: "Learn effective assessment strategies and evaluation methods for comprehensive student learning outcomes.",
      category: "Assessment",
      duration: "8 weeks",
      level: "Intermediate",
      progress: 0,
      status: "not-started",
      instructor: "Prof. Roberto Santos",
      rating: 4.7,
      students: 203,
      image: course4Image
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="status-badge completed">✓ Completed</span>
      case 'in-progress':
        return <span className="status-badge in-progress">🔄 In Progress</span>
      case 'started':
        return <span className="status-badge started">▶ Started</span>
      default:
        return <span className="status-badge not-started">⏸ Not Started</span>
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#28a745'
      case 'in-progress':
        return '#007bff'
      case 'started':
        return '#ffc107'
      default:
        return '#e9ecef'
    }
  }

  return (
    <div className="courses-page">
      <DashNav activePage="courses" />
      
      {/* Main Content */}
      <div className="courses-main-content">
        {/* Main Courses Content */}
        <main className="courses-content">
          {/* Professional Header Section */}
          <section className="page-header">
            <div className="header-content">
              <div className="header-text">
                <h1 className="page-title">Professional Development Courses</h1>
                <p className="page-subtitle">
                  Enhance your skills with our 4 comprehensive courses designed for educators and administrators
                </p>
              </div>
            </div>
          </section>

          {/* Main Courses Grid */}
          <section className="courses-grid-section">
            <div className="section-header">
              <h2 className="section-title">Available Courses</h2>
              <div className="view-controls">
                <button className="view-btn active">Grid View</button>
              </div>
            </div>
            
            {/* Left Scroll Arrow */}
            <div className="left-scroll-arrow" onClick={scrollLeft}>◀</div>
            
            {/* Right Scroll Arrow */}
            <div className="right-scroll-arrow" onClick={scrollRight}>▶</div>
            
            <div className="courses-grid">
              {courses.map((course) => (
                <div 
                  key={course.id} 
                  className="book-container"
                  onClick={() => handleCourseClick(course.id)}
                >
                  <div className="book">
                    <div className="book-cover">
                      <img src={course.image} alt={course.title} className="book-cover-img" />
                      <div className="book-title">{course.title}</div>
                      <div className="book-subtitle">{course.category}</div>
                      
                      <div className="card-badges">
                        {getStatusBadge(course.status)}
                      </div>
                      

                      
                      {course.status !== 'not-started' && (
                        <div className="course-progress">
                          <div className="progress-info">
                            <span className="progress-label">Progress</span>
                            <span className="progress-value">{course.progress}%</span>
                          </div>
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{
                                width: `${course.progress}%`,
                                backgroundColor: getProgressColor(course.status)
                              }}
                            ></div>
                          </div>
                        </div>
                      )}
                      
                      <div className="card-footer">
                        {course.status === 'not-started' ? (
                          <button className="enroll-button">
                            <span className="button-icon">📚</span>
                            Enroll Now
                          </button>
                        ) : course.status === 'completed' ? (
                          <button className="view-certificate-button">
                            <span className="button-icon">🏆</span>
                            View Certificate
                          </button>
                        ) : (
                          <button className="continue-button">
                            <span className="button-icon">▶️</span>
                            Continue Learning
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <div className="book-spine">
                      <div className="spine-title">{course.title.split(' ').slice(0, 2).join(' ')}</div>
                    </div>
                    
                    <div className="book-pages">
                      <div className="page-layer"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Back to Dashboard Button */}
      <div className="back-to-dashboard-section">
        <button 
          type="button" 
          className="back-to-dashboard-button"
          onClick={handleBackToDashboard}
        >
          <span className="back-icon">←</span>
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  )
}

export default Courses
