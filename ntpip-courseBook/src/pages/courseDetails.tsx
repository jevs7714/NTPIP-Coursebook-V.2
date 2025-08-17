import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import depedLogo from '../assets/Logo-DepEd-1 2.png'
import coursePdf from '../assets/course 1 The DepEd Non-Teaching Personnel.pdf'
import './courseDetails.css'

interface CourseDetailsProps {
  // Props can be added here if needed
}

const CourseDetails: React.FC<CourseDetailsProps> = () => {
  const navigate = useNavigate()
  const { courseId } = useParams()
  const [activeTab, setActiveTab] = useState<'overview' | 'modules' | 'progress' | 'resources'>('overview')

  const handleBackToCourses = () => {
    navigate('/courses')
  }

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  // Course data based on course ID
  const getCourseData = (id: string) => {
    const courseDataMap: { [key: string]: any } = {
      '1': {
        title: 'Professional Ethics & Standards',
        subtitle: 'Master professional conduct and ethical principles',
        category: 'Professional Development',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        instructor: 'Dr. Maria Santos',
        lastUpdated: 'January 2025',
        rating: 4.8,
        enrolledStudents: 245,
        completionRate: 100,
        description: 'Master professional conduct, ethical principles, and educational standards through comprehensive learning modules designed for educators and administrators.',
        objectives: [
          'Understand professional ethics in education',
          'Learn educational standards and compliance',
          'Develop ethical decision-making skills',
          'Master professional conduct guidelines',
          'Apply ethical principles in practice'
        ],
        modules: [
          {
            id: 1,
            title: 'Ethics Fundamentals',
            duration: '2 hours',
            topics: ['Ethical Principles', 'Professional Standards', 'Code of Conduct'],
            status: 'completed'
          },
          {
            id: 2,
            title: 'Educational Standards',
            duration: '3 hours',
            topics: ['Quality Standards', 'Compliance Requirements', 'Best Practices'],
            status: 'completed'
          },
          {
            id: 3,
            title: 'Decision Making',
            duration: '2.5 hours',
            topics: ['Ethical Dilemmas', 'Decision Frameworks', 'Case Studies'],
            status: 'completed'
          },
          {
            id: 4,
            title: 'Professional Practice',
            duration: '4 hours',
            topics: ['Implementation', 'Monitoring', 'Continuous Improvement'],
            status: 'completed'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Ethics Handbook', size: '2.4 MB' },
          { type: 'Video', name: 'Ethics in Education', size: '15 min' },
          { type: 'Template', name: 'Ethics Assessment Forms', size: '1.8 MB' },
          { type: 'Guide', name: 'Professional Standards Guide', size: '3.2 MB' }
        ]
      },
      '2': {
        title: 'Leadership in Education',
        subtitle: 'Develop essential leadership skills and strategic thinking',
        category: 'Leadership',
        duration: '10 weeks',
        difficulty: 'Advanced',
        instructor: 'Prof. Juan Dela Cruz',
        lastUpdated: 'February 2025',
        rating: 4.9,
        enrolledStudents: 189,
        completionRate: 75,
        description: 'Develop essential leadership skills and strategic thinking for educational leadership roles and management positions.',
        objectives: [
          'Understand educational leadership principles',
          'Develop strategic thinking skills',
          'Enhance team management abilities',
          'Master change management techniques',
          'Build organizational capacity'
        ],
        modules: [
          {
            id: 1,
            title: 'Leadership Foundations',
            duration: '3 hours',
            topics: ['Leadership Theories', 'Leadership Styles', 'Core Competencies'],
            status: 'completed'
          },
          {
            id: 2,
            title: 'Strategic Planning',
            duration: '4 hours',
            topics: ['Strategic Thinking', 'Planning Process', 'Goal Setting'],
            status: 'in-progress'
          },
          {
            id: 3,
            title: 'Team Management',
            duration: '2.5 hours',
            topics: ['Team Building', 'Motivation', 'Performance Management'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Change Management',
            duration: '3 hours',
            topics: ['Change Process', 'Resistance Management', 'Implementation'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Leadership Manual', size: '2.8 MB' },
          { type: 'Video', name: 'Leadership Masterclass', size: '20 min' },
          { type: 'Template', name: 'Strategic Plan Template', size: '1.2 MB' },
          { type: 'Guide', name: 'Change Management Guide', size: '3.5 MB' }
        ]
      },
      '3': {
        title: 'Digital Learning Technologies',
        subtitle: 'Explore cutting-edge digital tools and technologies',
        category: 'Technology',
        duration: '12 weeks',
        difficulty: 'Beginner',
        instructor: 'Engr. Carlos Mendoza',
        lastUpdated: 'March 2025',
        rating: 4.6,
        enrolledStudents: 156,
        completionRate: 0,
        description: 'Explore cutting-edge digital tools and technologies to enhance learning experiences and engagement in educational settings.',
        objectives: [
          'Understand digital learning fundamentals',
          'Explore educational technology tools',
          'Learn digital content creation',
          'Master online learning platforms',
          'Implement blended learning strategies'
        ],
        modules: [
          {
            id: 1,
            title: 'Digital Learning Basics',
            duration: '2 hours',
            topics: ['Digital Learning', 'Technology Integration', 'Benefits'],
            status: 'not-started'
          },
          {
            id: 2,
            title: 'Educational Tools',
            duration: '3 hours',
            topics: ['Learning Management Systems', 'Interactive Tools', 'Assessment Platforms'],
            status: 'not-started'
          },
          {
            id: 3,
            title: 'Content Creation',
            duration: '2.5 hours',
            topics: ['Digital Content', 'Multimedia', 'Interactive Elements'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Implementation',
            duration: '4 hours',
            topics: ['Strategy Development', 'Rollout Planning', 'Evaluation'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Digital Learning Guide', size: '2.1 MB' },
          { type: 'Video', name: 'Technology Overview', size: '18 min' },
          { type: 'Template', name: 'Digital Lesson Plans', size: '1.5 MB' },
          { type: 'Guide', name: 'Implementation Handbook', size: '2.8 MB' }
        ]
      },
      '4': {
        title: 'Student Assessment & Evaluation',
        subtitle: 'Learn effective assessment strategies and evaluation methods',
        category: 'Assessment',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        instructor: 'Prof. Roberto Santos',
        lastUpdated: 'April 2025',
        rating: 4.7,
        enrolledStudents: 203,
        completionRate: 0,
        description: 'Learn effective assessment strategies and evaluation methods for comprehensive student learning outcomes and educational improvement.',
        objectives: [
          'Understand assessment principles',
          'Learn evaluation methodologies',
          'Develop assessment tools',
          'Master data analysis techniques',
          'Implement improvement strategies'
        ],
        modules: [
          {
            id: 1,
            title: 'Assessment Fundamentals',
            duration: '2 hours',
            topics: ['Assessment Types', 'Principles', 'Best Practices'],
            status: 'not-started'
          },
          {
            id: 2,
            title: 'Evaluation Methods',
            duration: '3 hours',
            topics: ['Quantitative Methods', 'Qualitative Approaches', 'Mixed Methods'],
            status: 'not-started'
          },
          {
            id: 3,
            title: 'Tool Development',
            duration: '2.5 hours',
            topics: ['Assessment Tools', 'Rubrics', 'Questionnaires'],
            status: 'not-started'
          },
          {
            id: 4,
            title: 'Data Analysis',
            duration: '4 hours',
            topics: ['Statistical Analysis', 'Interpretation', 'Reporting'],
            status: 'not-started'
          }
        ],
        resources: [
          { type: 'PDF', name: 'Assessment Handbook', size: '2.3 MB' },
          { type: 'Video', name: 'Evaluation Methods', size: '22 min' },
          { type: 'Template', name: 'Assessment Tools', size: '1.9 MB' },
          { type: 'Guide', name: 'Data Analysis Guide', size: '3.1 MB' }
        ]
      }
    }
    
    return courseDataMap[id] || courseDataMap['1']
  }

  const courseData = getCourseData(courseId || '1')

  return (
    <div className="course-details-page">
      {/* Header */}
      <header className="course-details-header">
        <div className="course-details-header-content">
          <div className="deped-logo-section">
            <img src={depedLogo} alt="Department of Education Logo" className="deped-logo-img" />
          </div>
          <div className="course-details-title-section">
            <h1 className="course-details-main-title">
              COURSE DETAILS
            </h1>
            <p className="course-details-subtitle">
              Professional Development Learning System
            </p>
          </div>
          <div className="course-details-actions">
            <button className="back-button" onClick={handleBackToCourses}>
              ← Back to Courses
            </button>
            <button className="dashboard-button" onClick={handleBackToDashboard}>
              🏠 Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="course-details-main">
        <div className="course-details-container">
          {/* Course Header */}
          <section className="course-header-section">
            <div className="course-header-content">
              <div className="course-basic-info">
                <div className="course-category-badge">
                  {courseData.category}
                </div>
                <h2 className="course-title">{courseData.title}</h2>
                <p className="course-subtitle">{courseData.subtitle}</p>
                
                <div className="course-meta">
                  <div className="meta-item">
                    <span className="meta-icon">⏱️</span>
                    <span className="meta-label">Duration:</span>
                    <span className="meta-value">{courseData.duration}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">📊</span>
                    <span className="meta-label">Difficulty:</span>
                    <span className="meta-value">{courseData.difficulty}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">👨‍🏫</span>
                    <span className="meta-label">Instructor:</span>
                    <span className="meta-value">{courseData.instructor}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">📅</span>
                    <span className="meta-label">Updated:</span>
                    <span className="meta-value">{courseData.lastUpdated}</span>
                  </div>
                </div>

                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-value">{courseData.rating}</span>
                    <span className="stat-label">Rating</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{courseData.enrolledStudents}</span>
                    <span className="stat-label">Enrolled</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{courseData.completionRate}%</span>
                    <span className="stat-label">Completion</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Navigation Tabs */}
          <section className="course-tabs-section">
            <nav className="course-tabs">
              <button 
                className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`tab-button ${activeTab === 'modules' ? 'active' : ''}`}
                onClick={() => setActiveTab('modules')}
              >
                Modules
              </button>
              <button 
                className={`tab-button ${activeTab === 'progress' ? 'active' : ''}`}
                onClick={() => setActiveTab('progress')}
              >
                Progress
              </button>
              <button 
                className={`tab-button ${activeTab === 'resources' ? 'active' : ''}`}
                onClick={() => setActiveTab('resources')}
              >
                Resources
              </button>
            </nav>
          </section>

          {/* Tab Content */}
          <section className="tab-content-section">
            {activeTab === 'overview' && (
              <div className="tab-content overview-content">
                <div className="content-card">
                  <h3 className="content-title">Course Description</h3>
                  <p className="course-description">{courseData.description}</p>
                </div>
                
                <div className="content-card">
                  <h3 className="content-title">Learning Objectives</h3>
                  <ul className="objectives-list">
                    {courseData.objectives.map((objective: string, index: number) => (
                      <li key={index} className="objective-item">
                        <span className="objective-icon">✓</span>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'modules' && (
              <div className="tab-content modules-content">
                <div className="content-card">
                  <h3 className="content-title">Course Modules</h3>
                  <div className="modules-list">
                    {courseData.modules.map((module: any) => (
                      <div key={module.id} className={`module-item ${module.status}`}>
                        <div className="module-header">
                          <div className="module-info">
                            <h4 className="module-title">{module.title}</h4>
                            <span className="module-duration">{module.duration}</span>
                          </div>
                          <div className={`module-status ${module.status}`}>
                            {module.status === 'completed' && '✓ Completed'}
                            {module.status === 'in-progress' && '🔄 In Progress'}
                            {module.status === 'not-started' && '⏳ Not Started'}
                          </div>
                        </div>
                        <div className="module-topics">
                          {module.topics.map((topic: string, index: number) => (
                            <span key={index} className="topic-tag">{topic}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="tab-content progress-content">
                <div className="content-card">
                  <h3 className="content-title">Your Progress</h3>
                  <div className="progress-overview">
                    <div className="progress-circle">
                      <span className="progress-value">65%</span>
                      <span className="progress-label">Complete</span>
                    </div>
                    <div className="progress-details">
                      <div className="progress-stat">
                        <span className="stat-number">2</span>
                        <span className="stat-label">Modules Completed</span>
                      </div>
                      <div className="progress-stat">
                        <span className="stat-number">1</span>
                        <span className="stat-label">Module In Progress</span>
                      </div>
                      <div className="progress-stat">
                        <span className="stat-number">1</span>
                        <span className="stat-label">Module Remaining</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="tab-content resources-content">
                <div className="content-card">
                  <h3 className="content-title">Course Resources</h3>
                  
                  {/* PDF Viewer Section */}
                  <div className="pdf-viewer-section">
                    <h4 className="pdf-title">Course Material: The DepEd Non-Teaching Personnel</h4>
                    <div className="pdf-container">
                      <iframe
                        src={`${coursePdf}#toolbar=1&navpanes=1&scrollbar=1`}
                        title="Course PDF"
                        className="pdf-iframe"
                        width="100%"
                        height="600"
                      />
                    </div>
                    <div className="pdf-actions">
                      <a 
                        href={coursePdf} 
                        download="DepEd-Non-Teaching-Personnel-Course.pdf"
                        className="download-pdf-button"
                      >
                        📥 Download PDF
                      </a>
                      <button 
                        onClick={() => window.open(coursePdf, '_blank')}
                        className="open-pdf-button"
                      >
                        🔗 Open in New Tab
                      </button>
                    </div>
                  </div>
                  
                  <div className="resources-list">
                    {courseData.resources.map((resource: any, index: number) => (
                      <div key={index} className="resource-item">
                        <div className="resource-icon">
                          {resource.type === 'PDF' && '📄'}
                          {resource.type === 'Video' && '🎥'}
                          {resource.type === 'Template' && '📋'}
                          {resource.type === 'Guide' && '📖'}
                        </div>
                        <div className="resource-info">
                          <h4 className="resource-name">{resource.name}</h4>
                          <span className="resource-type">{resource.type}</span>
                        </div>
                        <div className="resource-size">
                          {resource.size}
                        </div>
                        <button className="download-button">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Course Actions */}
          <section className="course-actions-section">
            <div className="course-actions">
              <button className="action-button primary">
                Continue Learning
              </button>
              <button className="action-button secondary">
                Mark as Complete
              </button>
              <button className="action-button outline">
                Add to Favorites
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default CourseDetails
