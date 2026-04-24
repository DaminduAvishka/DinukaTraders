import React, { createContext, useState, useEffect } from 'react';

const initialCars = [
  {
    id: 1,
    name: "Dark Grey Sports SUV",
    price: "$85,000",
    image: "/images/car1.png",
    year: "2023",
    mileage: "12,000 km",
    fuel: "Petrol",
    category: "SUVs"
  },
  {
    id: 2,
    name: "Bright Blue Electric Sedan",
    price: "$72,500",
    image: "/images/car2.png",
    year: "2024",
    mileage: "5,000 km",
    fuel: "Electric",
    category: "Electric"
  },
  {
    id: 3,
    name: "Luxury Silver Sedan Edition",
    price: "$95,000",
    image: "/images/hero.png",
    year: "2024",
    mileage: "1,200 km",
    fuel: "Hybrid",
    category: "Sedans"
  },
  {
    id: 4,
    name: "Premium Charcoal SUV",
    price: "$68,900",
    image: "/images/car1.png",
    year: "2022",
    mileage: "24,000 km",
    fuel: "Diesel",
    category: "SUVs"
  },
  {
    id: 5,
    name: "Midnight Blue Executive",
    price: "$112,000",
    image: "/images/car2.png",
    year: "2024",
    mileage: "800 km",
    fuel: "Electric",
    category: "Luxury"
  },
  {
    id: 6,
    name: "Pearl White Urban CRV",
    price: "$45,000",
    image: "/images/hero.png",
    year: "2021",
    mileage: "42,000 km",
    fuel: "Petrol",
    category: "SUVs"
  },
  {
    id: 7,
    name: "Sapphire Hybrid Commuter",
    price: "$38,500",
    image: "/images/car1.png",
    year: "2022",
    mileage: "18,500 km",
    fuel: "Hybrid",
    category: "Sedans"
  },
  {
    id: 8,
    name: "Carbon Black Model S",
    price: "$88,000",
    image: "/images/car2.png",
    year: "2023",
    mileage: "15,000 km",
    fuel: "Electric",
    category: "Electric"
  }
];

export const InventoryContext = createContext();

export const InventoryProvider = ({ children }) => {
  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem('dinuka_cars');
    if (saved) return JSON.parse(saved);
    return initialCars;
  });

  // Make login secure and session-bound: reset on page reload/close
  const [isAdminAuth, setIsAdminAuth] = useState(false);

  useEffect(() => {
    localStorage.setItem('dinuka_cars', JSON.stringify(cars));
  }, [cars]);

  const addCar = (car) => {
    setCars([{ ...car, id: Date.now() }, ...cars]);
  };

  const deleteCar = (id) => {
    setCars(cars.filter(car => car.id !== id));
  };

  const loginAdmin = (username, password) => {
    if (username === 'admin' && password === 'DinuK#414') {
      setIsAdminAuth(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuth(false);
  };

  return (
    <InventoryContext.Provider value={{ cars, addCar, deleteCar, isAdminAuth, loginAdmin, logoutAdmin }}>
      {children}
    </InventoryContext.Provider>
  );
};
