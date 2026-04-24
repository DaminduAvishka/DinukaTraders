import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Do you offer financing options?",
    answer: "Yes, we partner with multiple leading banks and financial institutions to offer competitive financing rates and flexible payment terms tailored to your needs."
  },
  {
    question: "Can I trade in my old vehicle?",
    answer: "Absolutely. We offer transparent and highly competitive trade-in valuations. Bring your vehicle in for a quick appraisal while you browse our inventory."
  },
  {
    question: "Do the vehicles come with a warranty?",
    answer: "All our vehicles come with a standard 6-month comprehensive warranty. Extended warranty packages up to 3 years are also available for purchase."
  },
  {
    question: "Can I schedule a test drive online?",
    answer: "Yes, you can schedule a test drive by contacting us directly through our website or calling our showroom. We recommend booking in advance to ensure the vehicle is prepped and ready."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section section-bg">
      <div className="container">
        <div className="section-header">
          <div className="badge" style={{ marginBottom: '1rem' }}>Have Questions?</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                style={{ 
                  backgroundColor: 'var(--bg-card)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden'
                }}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.5rem',
                    textAlign: 'left',
                    fontWeight: '600',
                    fontSize: '1.125rem',
                    color: isOpen ? 'var(--primary)' : 'var(--text-main)'
                  }}
                >
                  {faq.question}
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {isOpen && (
                  <div style={{ padding: '0 1.5rem 1.5rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
