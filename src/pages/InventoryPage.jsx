import React, { useState, useEffect, useContext } from 'react';
import { ChevronRight, Fuel, Calendar, Gauge } from 'lucide-react';
import { motion } from 'framer-motion';

import { InventoryContext } from '../context/InventoryContext';

const InventoryPage = () => {
  const { cars: allCarsData } = useContext(InventoryContext);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredCars = filter === 'All' 
    ? allCarsData 
    : allCarsData.filter(car => car.category === filter);

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header specifically for inventory */}
      <section className="section section-bg" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="container">
           <div className="section-header" style={{ marginBottom: '0' }}>
            <div className="badge" style={{ marginBottom: '1rem' }}>Complete Inventory</div>
            <h1 className="section-title">All Premium Vehicles</h1>
            <p className="section-subtitle">Browse our fully expansive collection of pristine, verified luxury and premium cars across all classes.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            {['All', 'SUVs', 'Sedans', 'Electric', 'Luxury'].map(cat => (
              <button 
                key={cat} 
                className={`btn ${filter === cat ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setFilter(cat)}
                style={{ padding: '0.5rem 1.25rem' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-6">
            {filteredCars.map(car => (
              <div key={car.id} style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-color)',
                transition: 'var(--transition)',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-lg)'}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
              >
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', ':hover': { transform: 'scale(1.05)' } }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{car.name}</h3>
                  <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '1rem' }}>{car.price}</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      <Calendar size={16} /> {car.year}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      <Gauge size={16} /> {car.mileage}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      <Fuel size={16} /> {car.fuel}
                    </div>
                  </div>

                  <a href={`#reserve-${car.id}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '600', color: 'var(--accent-color)' }}>
                    View Details <ChevronRight size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
              No vehicles found in this category.
            </div>
          )}
        </div>
      </section>
    </motion.main>
  );
};

export default InventoryPage;
