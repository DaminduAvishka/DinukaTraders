import React from 'react';
import { Car } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--accent-color)', color: '#ffffff', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="grid grid-cols-4 gap-8" style={{ marginBottom: '3rem' }}>
          <div style={{ gridColumn: 'span 1' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: '#fff' }}>
              <Car size={28} />
              <span>Dinuka Traders</span>
            </Link>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              Premium vehicles for premium journeys. We redefine the car buying experience with truth, quality, and complete transparency.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: '#9ca3af', fontWeight: '500', ':hover': { color: '#ffffff' }, transition: 'var(--transition)' }}>FB</a>
              <a href="#" style={{ color: '#9ca3af', fontWeight: '500', ':hover': { color: '#ffffff' }, transition: 'var(--transition)' }}>IG</a>
              <a href="#" style={{ color: '#9ca3af', fontWeight: '500', ':hover': { color: '#ffffff' }, transition: 'var(--transition)' }}>X</a>
            </div>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Home</Link></li>
              <li><a href="/#listings" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Inventory</a></li>
              <li><a href="/#about" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>About Us</a></li>
              <li><a href="/#deals" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Success Stories</a></li>
              <li><a href="/#contact" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Inventory</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/inventory" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Luxury Sedans</Link></li>
              <li><Link to="/inventory" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Premium SUVs</Link></li>
              <li><Link to="/inventory" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Electric Vehicles</Link></li>
              <li><Link to="/inventory" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Hybrid Cars</Link></li>
              <li><Link to="/inventory" style={{ color: '#9ca3af', ':hover': { color: 'var(--primary)' } }}>Commercial Cars</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Newsletter</h4>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '1rem' }}>Subscribe to get the latest arrivals and premium deals.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="email" placeholder="Your email address" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: 'none', width: '100%', fontFamily: 'inherit' }} />
              <button className="btn btn-primary" style={{ padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md)' }}>Join</button>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #374151', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', color: '#9ca3af' }}>
          <p>&copy; {new Date().getFullYear()} Dinuka Traders. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ ':hover': { color: '#ffffff' } }}>Privacy Policy</a>
            <a href="#" style={{ ':hover': { color: '#ffffff' } }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
