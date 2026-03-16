import React from 'react';

const Order = () => {
  return (
    <section id="order" className="section order-section" style={{ backgroundColor: '#141414' }}>
      <h2 className="section-title">Order Online</h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#a4b0be' }}>
        Skip the line and enjoy our bold flavors from the comfort of your home.
      </p>
      <button className="cta-button">Start Your Order</button>
    </section>
  );
};

export default Order;