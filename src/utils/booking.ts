import type { Course } from '../data/courses';

export const handleCourseBooking = (course: Course, fallbackOnBook: (c: Course) => void) => {
  if (course.id === 'power-bi-basic' || course.id === 'tableau') {
    const isComplete = window.confirm('Have you completed the Advanced Excel training? It is required before booking this course.');
    if (!isComplete) return;
  }
  
  if (course.id === 'advanced-excel') {
    const isComplete = window.confirm('Have you completed the Basic Excel training? It is required before booking this course.');
    if (!isComplete) return;
  }

  if (['lms-course-module', 'lms-exam-module', 'lms-classroom-module', 'e-content'].includes(course.id)) {
    window.open('https://calendar.app.google/zPpoVFyxNTS3vSH27', '_blank');
  } else if (['tableau', 'mentimeter', 'power-bi-basic', 'basic-excel', 'advanced-excel', 'obs-studio'].includes(course.id)) {
    window.open('https://calendar.app.google/cqawdxoExQRYknba9', '_blank');
  } else if (['latex', 'ai-tools-research', 'digital-book-creation', 'ai-portfolio-dev'].includes(course.id)) {
    window.open('https://calendar.app.google/aGSfgWyNuP8PmUeHA', '_blank');
  } else if (course.id === 'smart-board') {
    window.open('https://calendar.app.google/TEf4gC3jGuYkxrpw6', '_blank');
  } else {
    fallbackOnBook(course);
  }
};
