import React from 'react';

const WhyChooseUs = () => {
  return (
    <section id="features" className="section features-section">
      <h2 className="section-title">Why Choose Us?</h2>
      
      <div className="features-grid">
        {/* Card 1 */}
        <div className="feature-card float-anim-1">
          <div className="feature-icon">🧼</div>
          <h3>100% Hygienic Kitchen</h3>
          <p>Our kitchen maintains the highest standards of cleanliness and food safety.</p>
        </div>

        

        {/* Card 3 */}
        <div className="feature-card float-anim-3">
          <div className="feature-icon">⏱️</div>
          <h3>Quick Service for Travelers</h3>
          <p>Special fast service for those on tight travel schedules.</p>
        </div>

        {/* Card 4 */}
        <div className="feature-card float-anim-1">
          <div className="feature-icon">💵</div>
          <h3>Budget-Friendly Meals</h3>
          <p>Delicious meals that won't strain your wallet - great value for money.</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;