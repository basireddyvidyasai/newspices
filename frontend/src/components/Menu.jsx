import React from 'react';

const Menu = () => {
  return (
    <section id="menu" className="section menu-section">
        <h2 className="section-title">Our Signature Menu</h2>
        <div className="ornament"><span>~</span><span className="star">★</span><span>~</span></div>
        
        <div className="menu-grid">
          {/* Card 1 */}
          <div className="menu-card">
            <div className="card-img-container">
               <div className="card-img tikka"></div>
               <div className="img-overlay">Order Now</div>
            </div>
            <div className="card-info">
              <h3>Spicy Paneer Tikka</h3>
              <p>Marinated in rich, smoky spices and grilled to absolute perfection.</p>
              <div className="card-footer">
                <span className="price">₹249</span>
                <button className="add-btn">+</button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="menu-card">
            <div className="card-img-container">
               <div className="card-img curry"></div>
               <div className="img-overlay">Order Now</div>
            </div>
            <div className="card-info">
              <h3>Fiery Chicken Curry</h3>
              <p>Our secret family recipe guaranteed to give you a delightful kick.</p>
              <div className="card-footer">
                <span className="price">₹389</span>
                <button className="add-btn">+</button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="menu-card">
            <div className="card-img-container">
               <div className="card-img naan"></div>
               <div className="img-overlay">Order Now</div>
            </div>
            <div className="card-info">
              <h3>Garlic Butter Naan</h3>
              <p>Soft, warm, and perfectly charred in our traditional tandoor oven.</p>
              <div className="card-footer">
                <span className="price">₹60</span>
                <button className="add-btn">+</button>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default Menu;