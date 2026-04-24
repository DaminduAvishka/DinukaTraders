import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { InventoryContext } from '../context/InventoryContext';
import { motion } from 'framer-motion';
import { Trash2, LogOut } from 'lucide-react';

const AdminDashboard = () => {
  const { cars, addCar, deleteCar, isAdminAuth, logoutAdmin } = useContext(InventoryContext);
  const navigate = useNavigate();

  const [newCar, setNewCar] = useState({
    name: '',
    price: '',
    image: '/images/hero.png', // default placeholder
    year: '',
    mileage: '',
    fuel: 'Petrol',
    category: 'SUVs'
  });

  useEffect(() => {
    if (!isAdminAuth) {
      navigate('/admin/login');
    }
  }, [isAdminAuth, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCar(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!newCar.name || !newCar.price) return;
    addCar(newCar);
    setNewCar({ name: '', price: '', image: '/images/hero.png', year: '', mileage: '', fuel: 'Petrol', category: 'SUVs' });
  };

  if (!isAdminAuth) return null;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="section"
      style={{ paddingTop: '8rem', minHeight: '80vh' }}
    >
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h1 className="section-title" style={{ marginBottom: 0 }}>Admin Dashboard</h1>
          <button onClick={logoutAdmin} className="btn btn-outline" style={{ display: 'flex', gap: '0.5rem', color: 'red', borderColor: 'red' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Add Car Form */}
          <div style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 600 }}>Add New Vehicle</h3>
            <form onSubmit={handleAddCar} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="input-group">
                <label className="input-label">Vehicle Name</label>
                <input type="text" className="input-field" value={newCar.name} onChange={e => setNewCar({...newCar, name: e.target.value})} required placeholder="e.g. BMW X5" />
              </div>
              <div className="input-group">
                <label className="input-label">Price</label>
                <input type="text" className="input-field" value={newCar.price} onChange={e => setNewCar({...newCar, price: e.target.value})} required placeholder="e.g. $85,000" />
              </div>
              <div className="input-group">
                <label className="input-label">Year</label>
                <input type="text" className="input-field" value={newCar.year} onChange={e => setNewCar({...newCar, year: e.target.value})} required placeholder="e.g. 2024" />
              </div>
              <div className="input-group">
                <label className="input-label">Vehicle Image</label>
                <input type="file" accept="image/*" className="input-field" onChange={handleImageChange} style={{ padding: '0.5rem' }} />
                {newCar.image && newCar.image !== '/images/hero.png' && (
                  <img src={newCar.image} alt="Preview" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px', marginTop: '0.5rem' }} />
                )}
              </div>
              <div className="input-group">
                <label className="input-label">Mileage</label>
                <input type="text" className="input-field" value={newCar.mileage} onChange={e => setNewCar({...newCar, mileage: e.target.value})} required placeholder="e.g. 15,000 km" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="input-group">
                  <label className="input-label">Fuel Type</label>
                  <select className="input-field" value={newCar.fuel} onChange={e => setNewCar({...newCar, fuel: e.target.value})}>
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>Electric</option>
                    <option>Hybrid</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Category</label>
                  <select className="input-field" value={newCar.category} onChange={e => setNewCar({...newCar, category: e.target.value})}>
                    <option>SUVs</option>
                    <option>Sedans</option>
                    <option>Electric</option>
                    <option>Luxury</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Add Vehicle</button>
            </form>
          </div>

          {/* List of Cars */}
          <div className="grid-cols-2" style={{ gridColumn: 'span 2' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 600 }}>Current Inventory ({cars.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '600px', overflowY: 'auto' }}>
              {cars.map(car => (
                <div key={car.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', background: '#fff', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={car.image} alt={car.name} style={{ width: '80px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <h4 style={{ fontWeight: 600 }}>{car.name}</h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{car.price} • {car.category} • {car.year}</p>
                    </div>
                  </div>
                  <button onClick={() => deleteCar(car.id)} style={{ color: 'red', background: 'rgba(255,0,0,0.1)', padding: '0.5rem', borderRadius: '50%' }}>
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              {cars.length === 0 && <p>No vehicles found.</p>}
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default AdminDashboard;
