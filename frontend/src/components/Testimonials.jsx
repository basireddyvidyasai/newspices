import React from 'react';

const Testimonials = () => {
  return (
    <section id="reviews" className="section reviews-section">
      <h2 className="section-title">What Our Guests Say</h2>
      
      <div className="reviews-grid">
        <div className="review-card-wrapper float-anim-1">
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The Fiery Chicken Curry absolutely blew my mind. Best restaurant on the highway, hands down! The flavors are incredibly authentic."</p>
            <h4>— Sarah Jenkins</h4>
          </div>
        </div>

        <div className="review-card-wrapper float-anim-2">
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Clean, hygienic, and the Garlic Butter Naan is to die for. We always make it a point to stop here during our road trips."</p>
            <h4>— David M.</h4>
          </div>
        </div>

        <div className="review-card-wrapper float-anim-3">
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Incredible ambiance and even better food. The budget-friendly meals don't sacrifice an ounce of quality. Highly recommend!"</p>
            <h4>— Priya Patel</h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;