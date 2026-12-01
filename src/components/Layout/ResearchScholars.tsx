import React, { useEffect, useState } from 'react';
import { Mail, Phone, Briefcase, User, X, GraduationCap } from 'lucide-react';
import kinnariImg from '../../assets/1.png';

interface ResearchScholar {
  id: string;
  name: string;
  subtitle: string;
  designation: string;
  role: string;
  phone?: string;
  email?: string;
  image?: string;
  description?: string;
}

const researchScholars: ResearchScholar[] = [
  {
    id: 'kinnari-mishra',
    name: 'Kinnari Mishra',
    subtitle: 'Ph.D. Scholar, ICT Trainer',
    designation: 'Ph.D. Scholar',
    role: 'ICT Trainer',
    image: kinnariImg,
    description:
      'ICT Manager and Computer Engineering professional with 12+ years of experience, dedicated to driving digital transformation, faculty development, and AI-enabled education.',
  },
  {
    id: 'nikhil-patil',
    name: 'Nikhil Patil',
    subtitle: 'Research Scholar, ICT Trainer',
    designation: 'Research Scholar',
    role: 'ICT Trainer',
    phone: '7096589655',
    email: 'nikhil.patil46327@paruluniversity.ac.in',
  },
];

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export const ResearchScholars: React.FC = () => {
  const [selectedScholar, setSelectedScholar] = useState<ResearchScholar | null>(null);

  useEffect(() => {
    if (!selectedScholar) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedScholar(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedScholar]);

  return (
    <section className="scholars-page">
      <div className="container">
        <div className="scholars-header">
          <div className="scholars-eyebrow">
            <GraduationCap size={16} />
            <span>ICT Cell • Parul University</span>
          </div>
          <h1 className="scholars-title">Research Scholars</h1>
          <p className="scholars-subtitle">
            Academic researchers and ICT trainers supporting university training initiatives.
          </p>
        </div>

        <div className="scholars-grid">
          {researchScholars.map((scholar) => (
            <article className="scholar-card animate-slide-up" key={scholar.id}>
              <div className="scholar-media">
                {scholar.image ? (
                  <img
                    src={scholar.image}
                    alt={scholar.name}
                    className="scholar-photo"
                  />
                ) : (
                  <div className="scholar-avatar-fallback" aria-hidden="true">
                    <span>{getInitials(scholar.name)}</span>
                  </div>
                )}
              </div>

              <div className="scholar-body">
                <span className="scholar-badge">{scholar.designation}</span>
                <h2 className="scholar-name">{scholar.name}</h2>
                <p className="scholar-role">{scholar.subtitle}</p>

                <div className="scholar-actions">
                  <button
                    type="button"
                    className="btn btn-primary scholar-profile-btn"
                    onClick={() => setSelectedScholar(scholar)}
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedScholar && (
        <div
          className="details-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scholar-profile-heading"
          onClick={() => setSelectedScholar(null)}
        >
          <div
            className="scholar-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="scholar-modal-header">
              <button
                type="button"
                className="close-btn"
                onClick={() => setSelectedScholar(null)}
                aria-label="Close profile"
              >
                <X size={20} />
              </button>

              <div className="scholar-modal-identity">
                {selectedScholar.image ? (
                  <img
                    src={selectedScholar.image}
                    alt={selectedScholar.name}
                    className="scholar-modal-avatar"
                  />
                ) : (
                  <div className="scholar-modal-initials" aria-hidden="true">
                    {getInitials(selectedScholar.name)}
                  </div>
                )}

                <div>
                  <span className="scholar-badge">{selectedScholar.role}</span>
                  <h2 id="scholar-profile-heading" className="scholar-modal-name">
                    {selectedScholar.name}
                  </h2>
                </div>
              </div>
            </div>

            <div className="scholar-modal-body">
              <div className="scholar-detail-list">
                <div className="scholar-detail-item">
                  <div className="scholar-detail-icon">
                    <User size={18} />
                  </div>
                  <div className="scholar-detail-content">
                    <span className="scholar-detail-label">Name</span>
                    <span className="scholar-detail-value">{selectedScholar.name}</span>
                  </div>
                </div>

                <div className="scholar-detail-item">
                  <div className="scholar-detail-icon">
                    <Briefcase size={18} />
                  </div>
                  <div className="scholar-detail-content">
                    <span className="scholar-detail-label">Designation</span>
                    <span className="scholar-detail-value">{selectedScholar.designation}</span>
                  </div>
                </div>

                {selectedScholar.phone && (
                  <div className="scholar-detail-item">
                    <div className="scholar-detail-icon">
                      <Phone size={18} />
                    </div>
                    <div className="scholar-detail-content">
                      <span className="scholar-detail-label">Phone No</span>
                      <a
                        href={`tel:${selectedScholar.phone}`}
                        className="scholar-detail-link"
                      >
                        {selectedScholar.phone}
                      </a>
                    </div>
                  </div>
                )}

                {selectedScholar.email && (
                  <div className="scholar-detail-item">
                    <div className="scholar-detail-icon">
                      <Mail size={18} />
                    </div>
                    <div className="scholar-detail-content">
                      <span className="scholar-detail-label">Email</span>
                      <a
                        href={`mailto:${selectedScholar.email}`}
                        className="scholar-detail-link"
                      >
                        {selectedScholar.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {selectedScholar.description && (
                <p className="scholar-modal-bio">{selectedScholar.description}</p>
              )}
            </div>

            <div className="scholar-modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedScholar(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
