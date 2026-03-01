import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-brand">Starter</div>
        <div className="nav-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#why-us">Why Us</a>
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

      <section id="why-us" className="why-us">
        <h2>Why Us</h2>
        <p className="why-us-intro">
          We stand apart because we genuinely care about the people we serve. Here is what makes us different.
        </p>
        <div className="why-us-grid">
          <div className="why-us-card">
            <span className="why-us-number">01</span>
            <h3>Proven Track Record</h3>
            <p>
              Over 200 projects delivered successfully across startups and enterprises alike.
              Our clients keep coming back because we consistently deliver on our promises.
            </p>
          </div>
          <div className="why-us-card">
            <span className="why-us-number">02</span>
            <h3>Customer-First Approach</h3>
            <p>
              Every decision we make starts with the end user in mind. We listen, iterate,
              and refine until the experience feels effortless.
            </p>
          </div>
          <div className="why-us-card">
            <span className="why-us-number">03</span>
            <h3>Cutting-Edge Technology</h3>
            <p>
              We leverage the latest frameworks and best practices to build products that
              are fast, scalable, and ready for the future.
            </p>
          </div>
          <div className="why-us-card">
            <span className="why-us-number">04</span>
            <h3>Dedicated Support</h3>
            <p>
              Our relationship does not end at launch. We provide ongoing support, maintenance,
              and guidance to ensure long-term success.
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
