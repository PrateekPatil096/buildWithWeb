import { Link } from 'react-router-dom';
import { events, sponsors } from '../data/events';
import EventCard from '../components/EventCard';
import Countdown from '../components/Countdown';
import './Home.css';

function Home() {
  const featuredEvents = events.filter(e => e.category === 'Competition').slice(0, 3);

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-grid"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-badge">🤖 RoboFiesta 2027</div>
          <h1 className="hero-title">
            Where <span className="highlight">Innovation</span> Meets <span className="highlight">Competition</span>
          </h1>
          <p className="hero-subtitle">
            Join us for the ultimate robotics extravaganza. Compete, learn, and connect with fellow tech enthusiasts.
          </p>
          <div className="hero-info">
            <div className="info-item">
              <span className="info-icon">📅</span>
              <div>
                <strong>March 15-16, 2027</strong>
                <span>[PLACEHOLDER: Confirm dates]</span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <strong>[PLACEHOLDER: Venue Name]</strong>
                <span>[PLACEHOLDER: City]</span>
              </div>
            </div>
          </div>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">
              Register Now
            </Link>
            <Link to="/events" className="btn btn-secondary">
              Explore Events
            </Link>
          </div>
          <Countdown targetDate="2027-03-15T09:00:00" />
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">8+</span>
              <span className="stat-label">Events</span>
            </div>
            <div className="stat">
              <span className="stat-number">₹2L+</span>
              <span className="stat-label">Prize Pool</span>
            </div>
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Participants</span>
            </div>
            <div className="stat">
              <span className="stat-number">2</span>
              <span className="stat-label">Days</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Competitions</h2>
          <p className="section-subtitle">
            Showcase your skills and win exciting prizes
          </p>
          <div className="grid grid-3">
            {featuredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/events" className="btn btn-secondary">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Why Attend */}
      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Why Attend RoboFiesta?</h2>
          <p className="section-subtitle">
            More than just a competition
          </p>
          <div className="grid grid-2">
            <div className="why-card card">
              <span className="why-icon">🏆</span>
              <h3>Win Big</h3>
              <p>Compete for prizes worth over ₹2 lakhs across multiple events</p>
            </div>
            <div className="why-card card">
              <span className="why-icon">🎓</span>
              <h3>Learn</h3>
              <p>Attend workshops on AI, IoT, and cutting-edge robotics</p>
            </div>
            <div className="why-card card">
              <span className="why-icon">🤝</span>
              <h3>Network</h3>
              <p>Connect with industry experts and fellow robotics enthusiasts</p>
            </div>
            <div className="why-card card">
              <span className="why-icon">🚀</span>
              <h3>Innovate</h3>
              <p>Push boundaries and bring your creative ideas to life</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="section sponsors-section">
        <div className="container">
          <h2 className="section-title">Our Sponsors</h2>
          <p className="section-subtitle">
            Powered by industry leaders
          </p>
          <div className="sponsors-grid">
            {sponsors.map((sponsor, index) => (
              <div key={index} className="sponsor-card card">
                <span className="sponsor-logo">{sponsor.logo}</span>
                <span className="sponsor-name">{sponsor.name}</span>
                <span className="sponsor-tier">{sponsor.tier}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Compete?</h2>
            <p>Registrations are open! Secure your spot now.</p>
            <Link to="/register" className="btn btn-primary">
              Register Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
