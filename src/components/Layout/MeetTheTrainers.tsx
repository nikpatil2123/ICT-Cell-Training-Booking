import React from 'react';
import kinnariImg from '../../assets/1.png';
import shivanshuImg from '../../assets/2.png';
import simaniImg from '../../assets/3.png';
import adityaImg from '../../assets/4.png';

interface Trainer {
  name: string;
  image?: string;
  title?: string;
  description?: string;
  role?: string;
  position?: string;
  specializations?: string[];
  email?: string;
}

const trainers: Trainer[] = [
  {
    name: 'Kinnari Mishra',
    image: kinnariImg,
    title: 'Manager',
    description: 'ICT Manager and Computer Engineering professional with 12+ years of experience, dedicated to driving digital transformation, faculty development, and AI-enabled education.',
  },
  {
    name: 'Shivanshu Pandey',
    image: shivanshuImg,
    title: 'Senior Assistant Manager',
    description: 'Skilled in Data Analysis, with a passion for transforming data into actionable business insights and driving data-driven decision making.',
  },
  {
    name: 'Simani Brahmbhatt',
    image: simaniImg,
    title: 'Assistant Manager',
    description: 'Experienced in Digital Marketing and ICT Operations with expertise in Advanced Excel, Power BI, Google Workspace, and Master Data Management.',
  },
  {
    name: 'Aditya Jadhav',
    image: adityaImg,
    title: 'Assistant Manager',
    description: 'ICT infrastructure, smart classroom technologies, and interactive panel deployment. Skilled in enterprise device management, Asset & Vendor Management, and technical operations across large-scale environments.',
  },
];

export const MeetTheTrainers: React.FC = () => {
  return (
    <section className="trainers-section">
      <div className="container">
        <div className="trainers-header">
          <h2 className="trainers-title">Meet the Trainers</h2>
          <p className="trainers-subtitle">The team behind every session</p>
          <p className="trainers-description">
            ICT Cell training is planned and delivered by this team reach out to them for domain-specific queries.
          </p>
        </div>
        <div className="trainers-grid">
          {trainers.map((trainer, index) => (
            <div className="trainer-card" key={index}>
              <div className="trainer-image">
                {trainer.image ? (
                  <img src={trainer.image} alt={trainer.name} className="trainer-photo" />
                ) : (
                  <span className="trainer-initial">
                    {trainer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                )}
              </div>
              <div className="trainer-info">
                <h3 className="trainer-name">{trainer.name}</h3>
                {trainer.title && <p className="trainer-title">{trainer.title}</p>}
                {trainer.description && <p className="trainer-desc">{trainer.description}</p>}
                {(trainer.role || trainer.position) && (
                  <p className="trainer-role">{trainer.role || trainer.position}</p>
                )}
                {trainer.specializations && (
                  <ul className="trainer-specs">
                    {trainer.specializations.map((spec, i) => (
                      <li key={i}>{spec}</li>
                    ))}
                  </ul>
                )}
                {trainer.email && (
                  <a className="trainer-email" href={`mailto:${trainer.email}`}>{trainer.email}</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
