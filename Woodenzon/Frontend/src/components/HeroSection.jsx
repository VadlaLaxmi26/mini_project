import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Your Trusted Digital Carpentry Platform</h1>
        <p className="hero-subtitle">
          Connect with skilled carpenters for furniture making, repairs, customization, 
          and interior woodwork. Book services, track orders, and pay securely - all in one place.
        </p>
        
        <div className="hero-buttons">
          <Link to="/signup" className="btn btn-primary">
            Get Started
          </Link>
          <a href="#services" className="btn btn-secondary">
            Explore Services
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Professional Carpenters</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5,000+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

