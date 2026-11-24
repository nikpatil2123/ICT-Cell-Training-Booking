import React from 'react';
import logoImg from '../../assets/LOGO.png';

interface HeaderProps {
  onLogoClick?: () => void;
  onTrainersClick?: () => void;
  onBookClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogoClick, onTrainersClick, onBookClick }) => {
  return (
    <header className="navbar">
      <div className="container navbar-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div
          className="logo-container"
          onClick={onLogoClick}
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        >
          <img src={logoImg} alt="Parul University Logo" style={{ height: '40px', objectFit: 'contain' }} />
        </div>

        <nav className="header-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}
            onClick={onTrainersClick}
          >
            Trainers
          </button>
          <button className="btn btn-primary" onClick={onBookClick} style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
            Book Training Now
          </button>
        </nav>
      </div>
    </header>
  );
};
