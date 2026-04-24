import React from 'react';
import { Star } from 'lucide-react';

const deals = [
  {
    id: 1,
    client: "Sarah Jenkins",
    review: "The easiest car buying experience I've ever had. The team at Dinuka Traders is transparent, professional, and treats you like family.",
    car: "2024 Luxury Sedan",
    rating: 5
  },
  {
    id: 2,
    client: "Michael Chen",
    review: "Got an amazing deal on my SUV. The paperwork was handled swiftly and the car was in immaculate condition just as advertised.",
    car: "2023 Premium SUV",
    rating: 5
  },
  {
    id: 3,
    client: "Emma & David",
    review: "We found our dream family car here. The 150-point inspection gave us the confidence to buy without any hesitation.",
    car: "2022 Electric Sedan",
    rating: 5
  }
];

const SuccessfulDeals = () => {
  return (
    <section id="deals" className="section">
      <div className="container">
        <div className="section-header">
          <div className="badge" style={{ marginBottom: '1rem' }}>Success Stories</div>
          <h2 className="section-title">Trusted by Hundreds</h2>
          <p className="section-subtitle">Read what our happy customers have to say about their experience with Dinuka Traders.</p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {deals.map(deal => (
            <div key={deal.id} style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '2rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)'
            }}>
              <div style={{ display: 'flex', gap: '0.25rem', color: '#fbbf24', marginBottom: '1rem' }}>
                {[...Array(deal.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                "{deal.review}"
              </p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <h4 style={{ fontWeight: '600' }}>{deal.client}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '500' }}>Purchased: {deal.car}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessfulDeals;
