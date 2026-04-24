import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import CarListings from '../components/CarListings';
import AboutUs from '../components/AboutUs';
import SuccessfulDeals from '../components/SuccessfulDeals';
import FAQ from '../components/FAQ';
import Location from '../components/Location';
import { motion } from 'framer-motion';

const Home = () => {
  useEffect(() => {
    // If there is a hash in the URL on load, scroll to it smoothly
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <CarListings />
      <AboutUs />
      <SuccessfulDeals />
      <FAQ />
      <Location />
    </motion.main>
  );
};

export default Home;
