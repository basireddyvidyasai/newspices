import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="section reach-us-section">
      <div className="reach-us-container">
        
        {/* Left Side: Contact Information */}
        <div className="reach-us-info">
          <h2 className="reach-title">Reach to us</h2>
          <div className="ornament">
            <span>~</span><span className="star">★</span><span>~</span>
          </div>

          {/* Serving Hours */}
          <div className="info-block">
            <h3 className="gold-heading">OUR SERVING HOURS</h3>
            <ul className="hours-list">
              <li>
                <span className="item-name">Tiffins</span>
                <span className="dots"></span>
                <span className="item-time">7:00 AM - 10:30 PM</span>
              </li>
              <li>
                <span className="item-name">Tea</span>
                <span className="dots"></span>
                <span className="item-time">5:00 AM - 11:30 PM</span>
              </li>
              <li>
                <span className="item-name">Fine - Dining</span>
                <span className="dots"></span>
                <span className="item-time">11:30 AM - 11:30 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="info-block">
            <h3 className="gold-heading">CONTACT INFO</h3>
            <ul className="contact-list">
              <li>
                <span className="icon">📍</span>
                <p>Spices Restaurant, Porumamilla, Andhra Pradesh</p>
              </li>
              <li className="divider"></li>
              <li>
                <span className="icon">📞</span>
                <p>+91 95053 67345  •  +91 83968 58511  •  +91 96428 67239</p>
              </li>
              <li className="divider"></li>
              <li>
                <span className="icon">✉️</span>
                <p>spicesrestaurants@gmail.com</p>
              </li>
              <li className="divider"></li>
            </ul>
          </div>
        </div>

        {/* Right Side: Google Map Embed & Directions Button */}
        <div className="reach-us-map-container">
          <iframe
            title="Spices Restaurant Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30832.39516308855!2d78.95411177431639!3d14.989963000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb49766b0e09f31%3A0x3beac6dd3793c78!2sSPICES%20RESTRAUNT!5e0!3m2!1sen!2sin!4v1773379468506!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-iframe"
          ></iframe>
          
          {/* THE GET DIRECTIONS BUTTON */}
          <div className="map-overlay">
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Spices+restaurant,+Porumamilla,+Andhra+Pradesh" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="directions-btn"
            >
              <span className="dir-icon">🗺️</span> Get Directions
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;