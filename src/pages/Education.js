import React from 'react';
import educationData from '../data/education.json';

const Education = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">👨🏼‍🎓 Education and Certificates</h1>
      
      {/* General Section */}
      <section>
        <h3 className="section-title">🎓 General</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '2rem' }}>
          <strong>Basic Qualification and Certificates</strong><br />
          Compilation of academic and professional materials that exemplifies my beliefs, skills, qualifications, education, training, and experiences.
        </p>
      </section>

      {/* Degrees Section */}
      <section>
        <h3 className="section-title">📒 Degrees Received</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '2rem' }}>
          Compilation of academic and professional materials that exemplifies my beliefs, skills, qualifications, education, training, and experiences.
        </p>
        
        <div className="timeline">

          {/* Polytechnique Sousse */}
          <div className="timeline-item">
            <div className="timeline-content">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', fontStyle: 'italic' }}>
                Polytechnique Sousse
              </h3>
              <img 
                src="/images/polytechnique.jpg" 
                alt="Polytechnique Sousse Logo" 
                className="company-logo"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100x100?text=POLYTECH';
                }}
              />
              <p style={{ fontWeight: '600', marginBottom: '1rem' }}>
                Software Engineering (2022 – 2025)
              </p>
              <ul className="responsibilities">
                <li>⚡ Specialized in full-stack development and software architecture.</li>
                <li>⚡ Completed various projects in web development, mobile apps, and system design.</li>
                <li>⚡ Strong foundation in computer science fundamentals and modern technologies.</li>
              </ul>
              <p style={{ marginTop: '1rem' }}>
                <a 
                  href="https://polytecsousse.tn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  Visit Website
                </a>
              </p>
            </div>
          </div>

          {/* ISSAT Sousse */}
          <div className="timeline-item">
            <div className="timeline-content">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', fontStyle: 'italic' }}>
                ISSAT Sousse
              </h3>
              <img 
                src="/images/téléchargement.png" 
                alt="ISSAT Sousse Logo" 
                className="company-logo"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100x100?text=ISSAT';
                }}
              />
              <p style={{ fontWeight: '600', marginBottom: '1rem' }}>
                Bachelor in Energy Engineering (2019 – 2022)
              </p>
              <ul className="responsibilities">
                <li>Specialized in renewable and sustainable energy systems.</li>
                <li>Completed advanced courses in thermodynamics, fluid mechanics, and energy management.</li>
                <li>Worked on academic projects focused on energy efficiency and sustainability.</li>
              </ul>
              <p style={{ marginTop: '1rem' }}>
                <a 
                  href="https://issatso.rnu.tn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  Visit Website
                </a>
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Certificates Section */}
      <section>
        <h3 className="section-title">📚 Certificates</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '2rem' }}>
          A collection of certificates obtained through training programs, workshops, and academies.
        </p>
        
        <div className="cert-grid">
          <div className="cert-card">
            <div style={{ border: '1px solid var(--border-color)', borderRadius: '0.5rem', padding: '1.5rem' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>HTML / CSS</p>
              <div className="cert-issuer">Microsoft Polytec Club</div>
            </div>
          </div>

          <div className="cert-card">
            <div style={{ border: '1px solid var(--border-color)', borderRadius: '0.5rem', padding: '1.5rem' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>CCNA1 / CCNA2</p>
              <div className="cert-issuer">Cisco Networking Academy</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education;
