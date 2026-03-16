import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="section hero-section">
      <div className="hero-content">
        <h1 className="animate-pop-in">Taste the <span className="highlight">Fire</span></h1>
        <p className="animate-slide-up">Extraordinary culinary experiences delivered to your table.</p>
        <a href="#menu" className="cta-button pulse-anim">Explore Our Menu</a>
      </div>
    </section>
  );
};

export default Hero;