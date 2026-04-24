import React from 'react';
import { ShieldCheck, Award, Clock } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="section section-bg">
      <div className="container">
        <div className="grid grid-cols-2 gap-8" style={{ alignItems: 'center' }}>
          <div>
            <div className="badge" style={{ marginBottom: '1rem' }}>Our Story</div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Automotive Excellence <br/> Since 2010.</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: '0', marginBottom: '2rem' }}>
              At Dinuka Traders, buying a car is more than just a transaction. It's the beginning of a journey. We have spent over a decade building a reputation for trust, quality, and exceptional customer service. Our curated selection of premium vehicles is rigorously inspected to ensure you drive away with peace of mind.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#e0e7ff', color: 'var(--primary)', borderRadius: 'var(--radius-lg)' }}>
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Verified Quality</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Every vehicle undergoes a 150-point comprehensive inspection before hitting our floor.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#e0e7ff', color: 'var(--primary)', borderRadius: 'var(--radius-lg)' }}>
                  <Award size={28} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Premium Selection</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We handpick the best models with low mileage and excellent histories.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#e0e7ff', color: 'var(--primary)', borderRadius: 'var(--radius-lg)' }}>
                  <Clock size={28} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Lifelong Support</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We offer extensive post-purchase support and complimentary first-service consultations.</p>
                </div>
              </div>
            </div>
            
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '8px solid #ffffff' }}>
              <img src="/images/car2.png" alt="Dinuka Traders Dealership" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', backgroundColor: 'var(--bg-main)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', lineHeight: '1' }}>15+</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: '500' }}>Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
