import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-brand">Starter</div>
        <div className="nav-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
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

      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p className="contact-intro">
          Have a question or want to work together? We would love to hear from you.
          Fill out the form below and our team will get back to you within 24 hours.
        </p>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input type="text" id="subject" placeholder="How can we help?" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Tell us more about your project or question..."></textarea>
          </div>
          <button type="submit" className="cta-btn contact-btn">Send Message</button>
        </form>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Starter. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
