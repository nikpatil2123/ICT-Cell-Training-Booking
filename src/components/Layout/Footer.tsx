import React from 'react';
import { Mail } from 'lucide-react';
import ictLogo from '../../assets/ICT.jpg';
import puLogo from '../../assets/LOGO.png';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <div className="footer-brand" style={{ flex: '1 1 400px' }}>
            <h3>ICT Cell, Parul University</h3>
            <p style={{ marginBottom: '1.5rem', maxWidth: '450px', lineHeight: '1.6' }}>
              The ICT Cell runs certified, instructor-led training for students and faculty across programming, cloud, data and design tools. Pick a domain, choose a slot, and confirm the trainer takes it from there.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                <Mail size={16} />
                <span>ictcell@paruluniversity.ac.in</span>
              </div>
            </div>
          </div>

          <div className="footer-image" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1.5rem' }}>
            <img src={ictLogo} alt="ICT Cell Logo" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%', border: '2px solid var(--border-color)' }} />
            <img src={puLogo} alt="Parul University Logo" style={{ maxWidth: '280px', height: 'auto' }} />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ICT Cell, Parul University.</p>
        </div>
      </div>
    </footer>
  );
};
