import React from 'react';

const Login = () => {
  return (
    <section id="login" className="section login-section" style={{ backgroundColor: '#0f0f0f' }}>
      <div className="about-glass" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Join the Club</h2>
        <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="email" placeholder="Email Address" required style={{ padding: '15px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white' }} />
          <input type="password" placeholder="Password" required style={{ padding: '15px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white' }} />
          <button type="submit" className="cta-button" style={{ marginTop: '10px' }}>Sign In</button>
        </form>
      </div>
    </section>
  );
};

export default Login;