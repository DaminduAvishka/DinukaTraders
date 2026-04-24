import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import InventoryPage from './pages/InventoryPage';
import { InventoryProvider } from './context/InventoryContext';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  useEffect(() => {
    // 1. Handle Navbar Shadow
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.style.boxShadow = 'var(--shadow-md)';
          navbar.style.padding = '0';
        } else {
          navbar.style.boxShadow = 'none';
          navbar.style.padding = '10px 0';
        }
      }
    };
    window.addEventListener('scroll', handleScroll);

    // 2. Handle Scroll Animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll('section');
    sections.forEach((sec) => {
      sec.classList.add('fade-in-section');
      observer.observe(sec);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <Router>
      <InventoryProvider>
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
          <Footer />
        </div>
      </InventoryProvider>
    </Router>
  );
}

export default App;
