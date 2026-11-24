import React from 'react';

import directorImg from '../../assets/dc.png';

interface HeroSectionProps {
  onBookClick: () => void;
  onViewAreasClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookClick, onViewAreasClick }) => {
  return (
    <section className="hero-section">
      <div className="container hero-container">

        {/* Left Column: Copywriting */}
        <div className="hero-content">
          <div className="hero-tagline">
            <span className="tagline-dash"></span>
            <span>ICT CELL · PARUL UNIVERSITY</span>
          </div>

          <h1 className="hero-title animate-slide-up">
            Book hands-on tech <span className="highlight">training sessions</span>, on your schedule.
          </h1>

          <p className="hero-description animate-slide-up" style={{ animationDelay: '0.1s' }}>
            The ICT Cell runs certified, instructor-led training for students and faculty across programming, cloud, data and design tools. Pick a domain, choose a slot, and confirm the trainer takes it from there.
          </p>

          <div className="hero-actions animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button className="btn hero-btn-book" onClick={onBookClick}>
              Book a Training Session ➜
            </button>
            <button className="btn hero-btn-areas" onClick={onViewAreasClick}>
              View Training Areas
            </button>
          </div>
        </div>

        {/* Right Column: Director Profile */}
        <div className="hero-graphic-container">
          <div className="director-info animate-slide-up" style={{ animationDelay: '0.3s', backgroundColor: 'var(--surface-primary)', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-highlight)', boxShadow: '0 12px 32px rgba(235, 93, 30, 0.08)', maxWidth: '360px', width: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ width: '100%', aspectRatio: '3/2', overflow: 'hidden', backgroundColor: '#fff', borderBottom: '1px solid var(--border-highlight)' }}>
              <img src={directorImg} alt="Yogesh Parmar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }} />
            </div>
            
            <div style={{ padding: '1.75rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '0.2rem', fontWeight: 700 }}>Mr. Yogesh Parmar</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Director, ICT Cell</p>
              </div>
              
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                Yogesh Parmar leads the ICT Cell at Parul University as the Director. He plays a pivotal role in development and implementing learning management systems, and expert training on various AI & ICT tools, showcasing his ability to manage and drive technological advancements.
              </p>
              
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '0.6rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--primary)', fontSize: '1.2rem', lineHeight: 1 }}>•</span> 15+ Years Diverse Experience
                </li>
                <li style={{ marginBottom: '0.6rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--primary)', fontSize: '1.2rem', lineHeight: 1 }}>•</span> 20+ M.Tech Students Guided
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--primary)', fontSize: '1.2rem', lineHeight: 1, marginTop: '0.1rem' }}>•</span> <span>20+ Reputed Conference & Journal Research Publications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
