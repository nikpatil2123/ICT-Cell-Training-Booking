import { useState } from 'react';
import { Header } from './components/Layout/Header';
import { HeroSection } from './components/Layout/HeroSection';
import { MeetTheTrainers } from './components/Layout/MeetTheTrainers';
import { Footer } from './components/Layout/Footer';
import { CourseGrid } from './components/Courses/CourseGrid';
import { CourseDetails } from './components/Courses/CourseDetails';
import { coursesData } from './data/courses';
import type { Course } from './data/courses';

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <div className="app-wrapper">
      <Header
        onLogoClick={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onTrainersClick={() => {
          const el = document.getElementById('meet-trainers-anchor');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onBookClick={() => {
          const el = document.getElementById('course-explorer-anchor');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main className="main-content">
        <HeroSection
          onBookClick={() => {
            const el = document.getElementById('course-explorer-anchor');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onViewAreasClick={() => {
            const el = document.getElementById('course-explorer-anchor');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        
        <div id="meet-trainers-anchor">
          <MeetTheTrainers />
        </div>
        
        <div id="course-explorer-anchor">
          <CourseGrid
            courses={coursesData}
            onSelectCourse={(course) => setSelectedCourse(course)}
            onBookCourse={() => {
              // Now handled externally in CourseCard directly
            }}
          />
        </div>
      </main>

      <Footer />

      {/* Course Detail Overlay Sheet */}
      {selectedCourse && (
        <CourseDetails
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onBook={() => {
            // Now handled externally in CourseDetails directly
          }}
        />
      )}
    </div>
  );
}

export default App;
