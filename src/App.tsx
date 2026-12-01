import { useEffect, useState } from 'react';
import { Header } from './components/Layout/Header';
import { HeroSection } from './components/Layout/HeroSection';
import { MeetTheTrainers } from './components/Layout/MeetTheTrainers';
import { ResearchScholars } from './components/Layout/ResearchScholars';
import { Footer } from './components/Layout/Footer';
import { CourseGrid } from './components/Courses/CourseGrid';
import { CourseDetails } from './components/Courses/CourseDetails';
import { coursesData } from './data/courses';
import type { Course } from './data/courses';

const normalizePath = (path: string) => path.replace(/\/+$/, '').toLowerCase() || '/';

const isResearchScholarRoute = (path: string) => {
  const normalized = normalizePath(path);
  return normalized === '/research-scholar' || normalized === '/research-scholars';
};

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const showResearchScholars = isResearchScholarRoute(pathname);

  useEffect(() => {
    document.title = showResearchScholars
      ? 'Research Scholars | ICT Cell Training Booking'
      : 'ICT Cell Training Booking';
  }, [showResearchScholars]);

  const navigateHome = (targetAnchorId?: string) => {
    if (showResearchScholars) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      if (targetAnchorId) {
        requestAnimationFrame(() => {
          const el = document.getElementById(targetAnchorId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (targetAnchorId) {
      const el = document.getElementById(targetAnchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      <Header
        onLogoClick={() => navigateHome()}
        onTrainersClick={() => navigateHome('meet-trainers-anchor')}
        onBookClick={() => navigateHome('course-explorer-anchor')}
      />

      <main className="main-content">
        {showResearchScholars ? (
          <ResearchScholars />
        ) : (
          <>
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
          </>
        )}
      </main>

      <Footer />

      {/* Course Detail Overlay Sheet */}
      {!showResearchScholars && selectedCourse && (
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
