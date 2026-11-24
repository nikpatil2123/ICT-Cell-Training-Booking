import React, { useState } from 'react';
import type { Course } from '../../data/courses';
import { X, Check, ChevronDown, ChevronUp, Clock, BookOpen, Star } from 'lucide-react';
import { CourseIcon } from './CourseCard';
import { handleCourseBooking } from '../../utils/booking';

interface CourseDetailsProps {
  course: Course;
  onClose: () => void;
  onBook: (course: Course) => void;
}

export const CourseDetails: React.FC<CourseDetailsProps> = ({ course, onClose, onBook }) => {
  // Store open state for each syllabus module
  const [openModules, setOpenModules] = useState<Record<number, boolean>>({ 0: true });

  const toggleModule = (index: number) => {
    setOpenModules(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="details-overlay" onClick={onClose}>
      <div className="details-modal" onClick={e => e.stopPropagation()}>
        <div className="details-header">
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div className="course-card-icon" style={{ marginBottom: 0 }}>
              <CourseIcon name={course.icon} />
            </div>
            <div>
              <span className="badge badge-analytics" style={{ marginBottom: '0.25rem' }}>
                {course.category}
              </span>
              <h2 style={{ fontSize: '1.75rem' }}>{course.title}</h2>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <Clock size={16} />
              <span><strong>Duration:</strong> {course.duration}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <BookOpen size={16} />
              <span><strong>Difficulty:</strong> {course.level}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <Star size={16} fill="var(--accent-amber)" stroke="var(--accent-amber)" />
              <span><strong>Rating:</strong> {course.rating} / 5.0 ({course.reviewsCount} reviews)</span>
            </div>
          </div>
        </div>

        <div className="details-body">
          <div>
            <section style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>About the Course</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{course.longDescription}</p>
            </section>

            <section style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>What You Will Learn</h3>
              <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                {course.learnings.map((learning, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                    <Check size={18} style={{ color: 'var(--accent-teal)', flexShrink: 0, marginTop: '0.2rem' }} />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Syllabus Breakdown</h3>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {course.syllabus.map((item, idx) => (
                  <div key={idx} className="syllabus-accordion-item">
                    <button className="syllabus-trigger" onClick={() => toggleModule(idx)}>
                      <span>{item.title}</span>
                      {openModules[idx] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {openModules[idx] && (
                      <div className="syllabus-content">
                        <ul>
                          {item.topics.map((topic, tIdx) => (
                            <li key={tIdx}>{topic}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="side-panel">
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Prerequisites
              </h4>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {course.prerequisites.map((pre, idx) => (
                  <li key={idx} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    • {pre}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Assigned Instructor</h4>
              <div className="trainer-card">
                <img src={course.trainer.avatar} alt={course.trainer.name} className="trainer-avatar" />
                <div>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{course.trainer.name}</h5>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{course.trainer.role}</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'lms-course-module',
                'lms-exam-module',
                'lms-classroom-module',
                'e-content',
                'tableau',
                'mentimeter',
                'power-bi-basic',
                'basic-excel',
                'advanced-excel',
                'obs-studio',
                'latex',
                'ai-tools-research',
                'digital-book-creation',
                'ai-portfolio-dev',
                'smart-board'
              ].includes(course.id) && (
                <div style={{
                  fontSize: '0.8rem',
                  padding: '0.75rem',
                  borderRadius: 'var(--border-radius-sm)',
                  backgroundColor: 'var(--primary-light)',
                  border: '1px solid rgba(235, 93, 30, 0.2)',
                  color: 'var(--text-primary)',
                  marginBottom: '0.5rem',
                  lineHeight: '1.4'
                }}>
                  <strong>Note:</strong> Coordinated via Google Calendar Slots.
                </div>
              )}
              <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textAlign: 'center' }}>
                Accredited Course • Completion Certificate Included
              </div>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem' }}
                onClick={() => handleCourseBooking(course, onBook)}
              >
                {[
                  'lms-course-module',
                  'lms-exam-module',
                  'lms-classroom-module',
                  'e-content',
                  'tableau',
                  'mentimeter',
                  'power-bi-basic',
                  'basic-excel',
                  'advanced-excel',
                  'obs-studio',
                  'latex',
                  'ai-tools-research',
                  'digital-book-creation',
                  'ai-portfolio-dev',
                  'smart-board'
                ].includes(course.id) ? 'Book via Google Calendar' : 'Book This Training'}
              </button>
            </div>
          </div>
        </div>

        <div className="details-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close Explorer
          </button>
          <button className="btn btn-primary" onClick={() => handleCourseBooking(course, onBook)}>
            Proceed to Book
          </button>
        </div>
      </div>
    </div>
  );
};
