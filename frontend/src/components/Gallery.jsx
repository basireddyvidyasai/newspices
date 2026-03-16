import React from 'react';

const Gallery = () => {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="gallery-overlay">
        <h2 className="section-title" style={{ color: '#fff', textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
          A Taste of Our Vibe
        </h2>
        
        <div className="image-grid">
          <div className="gallery-img-container">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Restaurant Interior" />
          </div>
          <div className="gallery-img-container">
            <img src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Spicy Food Bowl" />
          </div>
          <div className="gallery-img-container">
            <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Dining Experience" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;