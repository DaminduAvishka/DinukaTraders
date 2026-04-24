import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Location = () => {
  return (
    <section id="contact" className="section" style={{ borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="badge" style={{ marginBottom: '1rem' }}>Visit Us</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Where to Locate Us</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: '0', marginBottom: '2.5rem' }}>
              Drop by our state-of-the-art showroom. Our friendly team is ready to assist you in finding your dream car.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-md)', color: 'var(--accent-color)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Showroom Address</h4>
                  <p style={{ color: 'var(--text-muted)' }}>123 Auto Avenue, Premium District<br/>Colombo 05, Sri Lanka</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-md)', color: 'var(--accent-color)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Phone Number</h4>
                  <p style={{ color: 'var(--text-muted)' }}>+94 77 123 4567<br/>+94 11 234 5678</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-md)', color: 'var(--accent-color)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Email</h4>
                  <p style={{ color: 'var(--text-muted)' }}>info@dinukatraders.com<br/>sales@dinukatraders.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: '#f3f4f6', borderRadius: 'var(--radius-md)', color: 'var(--accent-color)' }}>
                  <Clock size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Business Hours</h4>
                  <p style={{ color: 'var(--text-muted)' }}>Monday - Saturday: 9:00 AM - 6:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ minHeight: '400px', backgroundColor: '#e5e7eb', borderRadius: 'var(--radius-lg)', overflow: 'hidden', position: 'relative' }}>
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1400&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} alt="Map location" />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'var(--bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
               <MapPin size={32} color="var(--primary)" style={{ margin: '0 auto 0.5rem' }} />
               <h4 style={{ fontWeight: '700' }}>Dinuka Traders</h4>
               <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>123 Auto Avenue</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
