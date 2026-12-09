import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">🤖</span>
              <span className="logo-text">RoboFiesta</span>
            </Link>
            <p className="footer-tagline">
              Where Innovation Meets Competition
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram" className="social-link">📷</a>
              <a href="#" aria-label="Twitter" className="social-link">🐦</a>
              <a href="#" aria-label="LinkedIn" className="social-link">💼</a>
              <a href="#" aria-label="YouTube" className="social-link">🎬</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/schedule">Schedule</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Events</h4>
            <ul>
              <li><Link to="/events/1">Robo Wars</Link></li>
              <li><Link to="/events/2">Line Follower</Link></li>
              <li><Link to="/events/3">Drone Racing</Link></li>
              <li><Link to="/events/4">Hackathon</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <ul>
              <li>📍 [PLACEHOLDER: Venue Address]</li>
              <li>📧 info@robofiesta.com</li>
              <li>📞 +91 XXXXX XXXXX</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2027 RoboFiesta. All rights reserved.</p>
          <p className="footer-note">
            Built with ❤️ for robotics enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
