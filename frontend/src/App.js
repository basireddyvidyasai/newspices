import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Order from './components/Order';
import Login from './components/Login';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Home from './components/Home';
import './App.css'; // This holds all the animations and smooth scrolling CSS from earlier!
import './css/About.css'; // Specific styles for the Navbar

function App() {
  return (
    <div className="spices-app">
      <Navbar />
      
      {/* All sections stacked on top of each other on one page */}
      <main className="main-content">

        <Home />
        <Menu />
        <WhyChooseUs />
        <About />
        <Gallery /> {/*New gallery section */}
        <Testimonials />{/*Testimonals Section*/}
        <Contact />
        <Order />
        <Login />
      </main>

      <footer className="footer" style={{ textAlign: 'center', padding: '30px', background: '#000', color: '#57606f' }}>
        <p>© 2026 Spices Restaurants. Crafted with flavor.</p>
      </footer>
    </div>
  );
}

export default App;