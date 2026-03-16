import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // List of all the section IDs on our page
      const sections = ['home', 'menu', 'about', 'contact', 'order', 'login'];
      
      // We add an offset (e.g., 200px) so it highlights right before you hit the exact top
      const scrollPosition = window.scrollY + 200; 

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          // If our scroll position is inside this section's top and bottom boundaries
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup the event listener when the component unmounts
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">🌶️ <span className="glow-text">Spices</span></div>
      <ul className="nav-links">
        <li>
          <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
        </li>
        <li>
          <a href="#menu" className={activeSection === 'menu' ? 'active' : ''}>Menu</a>
        </li>
        <li>
          <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About Us</a>
        </li>
        <li>
          <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact Us</a>
        </li>
        <li>
          <a href="#order" className={`nav-btn order-btn ${activeSection === 'order' ? 'active-btn' : ''}`}>Order</a>
        </li>
        <li>
          <a href="#login" className={`nav-btn login-btn ${activeSection === 'login' ? 'active-btn' : ''}`}>Login / Sign Up</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;