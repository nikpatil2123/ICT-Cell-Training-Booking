import React from 'react';
import type { Course } from '../../data/courses';
import { BarChart, BookOpen, Award, Users, Layers, Tv, Video, FileSpreadsheet, Table, FileText, Search, Book, Globe, Monitor } from 'lucide-react';
import { handleCourseBooking } from '../../utils/booking';

interface CourseCardProps {
  course: Course;
  onSelect?: (course: Course) => void;
  onBook: (course: Course) => void;
}

// Helper component to render the correct Lucide icon
export const CourseIcon: React.FC<{ name: string; size?: number }> = ({ name, size = 24 }) => {
  switch (name) {
    case 'BarChart2':
      return <BarChart size={size} />;
    case 'PieChart':
      return <BarChart size={size} style={{ transform: 'rotate(90deg)' }} />;
    case 'BookOpen':
      return <BookOpen size={size} />;
    case 'Award':
      return <Award size={size} />;
    case 'Users':
      return <Users size={size} />;
    case 'Layers':
      return <Layers size={size} />;
    case 'Tv':
      return <Tv size={size} />;
    case 'Video':
      return <Video size={size} />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet size={size} />;
    case 'Table':
      return <Table size={size} />;
    case 'FileText':
      return <FileText size={size} />;
    case 'Search':
      return <Search size={size} />;
    case 'Book':
      return <Book size={size} />;
    case 'Globe':
      return <Globe size={size} />;
    case 'Monitor':
      return <Monitor size={size} />;
    default:
      return <BookOpen size={size} />;
  }
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, onBook }) => {
  // Category specific CSS class
  const getBadgeClass = (category: string) => {
    switch (category) {
      case 'Data Analytics':
        return 'badge-analytics';
      case 'LMS Modules':
        return 'badge-lms';
      case 'Digital & Academic Writing':
        return 'badge-writing';
      case 'AI & Content Creation':
        return 'badge-ai';
      case 'Classroom Tech':
        return 'badge-classroom';
      default:
        return 'badge-analytics';
    }
  };

  return (
    <div className="course-card animate-slide-up" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {course.imageUrl && (
        <div className="course-card-image" style={{ width: '100%', height: '160px', overflow: 'hidden', borderBottom: '1px solid var(--border-color)' }}>
          <img src={course.imageUrl} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}
      <div className="course-card-body" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
          <div className="course-card-icon">
            <CourseIcon name={course.icon} />
          </div>
          <span className={`badge ${getBadgeClass(course.category)}`}>
            {course.category}
          </span>
        </div>

        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-desc">{course.shortDescription}</p>


        <div className="course-card-footer" style={{ marginTop: 'auto' }}>

          <button className="btn btn-primary" onClick={() => handleCourseBooking(course, onBook)}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};
