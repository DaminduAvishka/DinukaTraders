import React, { useState } from 'react';
import { Car, Menu, Phone, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { InventoryContext } from '../context/InventoryContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAdminAuth } = React.useContext(InventoryContext);

  const navLinks = [
    { name: 'Home', path: '/', isHome: true },
    { name: 'Inventory', path: '/inventory' },
    { name: 'About Us', path: '/#about', isAnchor: true },
    { name: 'Success Stories', path: '/#deals', isAnchor: true },
    { name: 'FAQ', path: '/#faq', isAnchor: true }
  ];

  const handleLinkClick = (link) => {
    setIsOpen(false);
    if (link.isHome && window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="navbar" style={{ zIndex: 1000, position: 'fixed', top: 0, width: '100%', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '4.5rem' }}>
          <Link to="/" className="logo" onClick={() => handleLinkClick({ isHome: true })}>
            <Car size={28} />
            <span>Dinuka Traders</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="nav-links hidden md:flex gap-6">
            {navLinks.map((link, idx) => (
              link.isAnchor ? 
                <a key={idx} href={link.path} className="nav-link" onClick={() => handleLinkClick(link)}>{link.name}</a> :
                <Link key={idx} to={link.path} className="nav-link" onClick={() => handleLinkClick(link)}>{link.name}</Link>
            ))}
          </div>

          <div className="nav-actions">
            <a href="/#contact" className="btn btn-primary hidden md:inline-flex px-4 py-2 text-sm">
              <Phone size={16} /> Contact Us
            </a>
            <button className="btn md:hidden" style={{ padding: '0.5rem', zIndex: 1002, position: 'relative' }} onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            style={{ 
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: '#ffffff',
              zIndex: 999, // just behind the navbar so toggle button is clickable
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '2rem'
            }}
            className="md:hidden"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'flex-start', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
              {navLinks.map((link, idx) => (
                link.isAnchor ? 
                  <a key={idx} href={link.path} onClick={() => handleLinkClick(link)} style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)', textDecoration: 'none' }}>{link.name}</a> :
                  <Link key={idx} to={link.path} onClick={() => handleLinkClick(link)} style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)', textDecoration: 'none' }}>{link.name}</Link>
              ))}
              <a href="/#contact" className="btn btn-primary" onClick={() => handleLinkClick({})} style={{ fontSize: '1.125rem', padding: '0.85rem 1.75rem', marginTop: '1.5rem', display: 'inline-flex', width: '100%' }}>
                <Phone size={20} /> Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
