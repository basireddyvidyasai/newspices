import React from 'react';

const About = () => {
  return (
    <section id="about" className="about-wrapper">
      {/* Main About Content */}
      <div className="about-main-section">
        <div className="about-content">
          <h2 className="about-subtitle">About Us</h2>
          <div className="ornament">
             <span></span> <span className="star">★</span> <span></span>
          </div>
          <h3 className="gold-text-small">SPICES RESTAURANT SINCE 2021</h3>
          <p className="about-description">
            Welcome to <strong>Spices Restaurant</strong>, your ultimate destination for authentic flavors 
            located on <strong>Porumamilla Badvel Road</strong>. We take pride in serving a rich tapestry 
            of cuisines, from the vibrant spices of South India to North Indian, Mughlai, and flavorful Chinese. 
            Our carefully curated menu features everything from rich, authentic curries and delicious 
            tandoori to aromatic biryanis.
          </p>
          <p className="about-description">
            We create unforgettable dining experiences with welcoming ambiance and passionate culinary excellence. 
            At Spices, we believe in bringing great flavors closer to you, making every meal a delightful 
            celebration for families and travelers along the highway.
          </p>
        </div>

        <div className="about-image-wrapper">
          {/* This matches the Chef in your reference photo */}
          <div className="chef-image"></div>
          {/* Small spice bowl floating element like the reference */}
          <div className="floating-spice-bowl"></div>
        </div>
      </div>

      {/* Feature Cards Grid (Why Choose Us) */}
      <div className="features-grid">
  {/* Feature 1: Family */}
  <div className="feature-card">
    <div className="feature-top">
      <div className="feature-img-box">
        <img 
          src="https://images.pexels.com/photos/1673876/pexels-photo-1673876.jpeg?auto=compress&cs=tinysrgb&w=300" 
          alt="Family Focused" 
        />
      </div>
      <p>FAMILY-FOCUSED AMBIANCE</p>
    </div>
    <div className="feature-bottom"></div>
  </div>

  {/* Feature 2: Signature Spices */}
  <div className="feature-card">
    <div className="feature-top">
      <div className="feature-img-box">
        <img 
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=300&auto=format&fit=crop" 
          alt="Signature Spices" 
        />
      </div>
      <p>SIGNATURE SPICE BLENDS</p>
    </div>
    <div className="feature-bottom"></div>
  </div>

  {/* Feature 3: Hygienic & Fresh */}
  <div className="feature-card">
    <div className="feature-top">
      <div className="feature-img-box">
        <img 
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=300&auto=format&fit=crop" 
          alt="Hygienic Kitchen" 
        />
      </div>
      <p>HYGIENIC & FRESH</p>
    </div>
    <div className="feature-bottom"></div>
  </div>
</div>
    </section>
  );
};

export default About;