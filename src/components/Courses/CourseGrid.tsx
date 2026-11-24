import React, { useState, useMemo } from 'react';
import type { Course } from '../../data/courses';
import { CourseCard } from './CourseCard';
import { Search, BookOpen } from 'lucide-react';

interface CourseGridProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onBookCourse: (course: Course) => void;
}

export const CourseGrid: React.FC<CourseGridProps> = ({ courses, onSelectCourse, onBookCourse }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    'Data Analytics',
    'LMS Modules',
    'AI & Content Creation',
    'Classroom Tech',
    'Digital & Academic Writing',
    'Smart Board'
  ];

  // Filtered courses calculation
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = 
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory ? course.category === selectedCategory : true;
      
      return matchesSearch && matchesCategory;
    });
  }, [courses, searchTerm, selectedCategory]);

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
      <div className="explorer-header">
        <h1 className="serif-heading">Empower Your Teaching & Analysis</h1>
        <p style={{ fontSize: '1.15rem' }}>
          Browse our customized training courses designed for professional researchers, educators, and data analysts.
        </p>
      </div>

      <div className="explorer-filters">
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="search-box-container" style={{ width: '100%', maxWidth: '600px' }}>
            <Search className="search-box-icon" size={18} />
            <input
              type="text"
              className="search-input-field"
              placeholder="Search trainings by name, keywords, or topics..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: selectedCategory === cat ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                backgroundColor: selectedCategory === cat ? 'var(--primary-light)' : 'var(--surface-primary)',
                color: selectedCategory === cat ? 'var(--primary)' : 'var(--text-secondary)',
                transition: 'all 0.2s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
          <div>
            Showing <strong>{filteredCourses.length}</strong> of {courses.length} trainings
          </div>
          {(searchTerm || selectedCategory) && (
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory(null); }}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="card-grid">
          {filteredCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onSelect={onSelectCourse}
              onBook={onBookCourse}
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '5rem 2rem', background: 'var(--surface-primary)', borderRadius: 'var(--border-radius-xl)', border: '1px solid var(--border-color)' }}>
          <BookOpen size={48} style={{ color: 'var(--text-tertiary)', marginBottom: '1.5rem' }} />
          <h3>No trainings match your search</h3>
          <p style={{ maxWidth: '400px', margin: '0.5rem auto 1.5rem auto' }}>
            Try adjusting your search criteria, clearing filters, or exploring related keywords.
          </p>
          <button className="btn btn-secondary" onClick={() => { setSearchTerm(''); setSelectedCategory(null); }}>
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
