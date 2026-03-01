import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-brand">Starter</div>
        <div className="nav-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section id="hero" className="hero">
        <h1>Build Something Amazing</h1>
        <p>A modern solution for your next big idea. Fast, reliable, and beautifully crafted.</p>
        <button className="cta-btn">Get Started</button>
      </section>

      <section id="about" className="about">
        <h2>About Us</h2>
        <div className="about-grid">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>
              We believe in creating tools that empower people to do their best work.
              Our team is dedicated to building products that are simple, powerful, and delightful to use.
            </p>
          </div>
          <div className="about-card">
            <h3>What We Do</h3>
            <p>
              From concept to launch, we help bring ideas to life. We focus on clean design,
              performant code, and exceptional user experiences that make a real difference.
            </p>
          </div>
          <div className="about-card">
            <h3>Why Choose Us</h3>
            <p>
              With years of experience and a passion for quality, we deliver results that
              exceed expectations. Your success is our success.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Starter. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
