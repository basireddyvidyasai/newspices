import React from 'react';

const Home = () => {
  return (
    <main className="main-content">
      {/* Hero Section with Parallax Background */}
      <section id="home" className="section hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="animate-pop-in">Taste the <span className="highlight">Fire</span></h1>
          <p className="animate-slide-up">Extraordinary culinary experiences delivered to your table.</p>
          <div className="hero-btns">
            <a href="#menu" className="cta-button pulse-anim">Explore Menu</a>
            <a href="#contact" className="cta-secondary">Book a Table</a>
          </div>
        </div>
      </section>

      
      

      {/* About Section with Glassmorphism */}
      
    </main>
  );
};

export default Home;