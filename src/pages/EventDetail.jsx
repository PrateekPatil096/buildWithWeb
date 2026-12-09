import { useParams, Link } from 'react-router-dom';
import { events } from '../data/events';
import './EventDetail.css';

function EventDetail() {
  const { id } = useParams();
  const event = events.find(e => e.id === parseInt(id));

  if (!event) {
    return (
      <main className="event-detail-page">
        <div className="container">
          <div className="not-found">
            <h1>Event Not Found</h1>
            <p>The event you're looking for doesn't exist.</p>
            <Link to="/events" className="btn btn-primary">
              Back to Events
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const getCategoryClass = (category) => {
    switch (category.toLowerCase()) {
      case 'competition':
        return 'badge-competition';
      case 'workshop':
        return 'badge-workshop';
      case 'talk':
        return 'badge-talk';
      default:
        return 'badge-competition';
    }
  };

  return (
    <main className="event-detail-page">
      <section className="page-header">
        <div className="container">
          <Link to="/events" className="back-link">
            ← Back to Events
          </Link>
          <span className={`badge ${getCategoryClass(event.category)}`}>
            {event.category}
          </span>
          <h1 className="page-title">{event.name}</h1>
          <p className="event-prize-big">{event.prize}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="event-detail-grid">
            <div className="event-main">
              <div className="event-section">
                <h2>About This Event</h2>
                <p>{event.description}</p>
              </div>

              <div className="event-section">
                <h2>Rules & Guidelines</h2>
                <ul className="rules-list">
                  {event.rules.map((rule, index) => (
                    <li key={index}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="event-sidebar">
              <div className="sidebar-card card">
                <h3>Event Details</h3>
                <ul className="details-list">
                  <li>
                    <span className="detail-icon">📅</span>
                    <div>
                      <strong>Date</strong>
                      <span>{event.date}</span>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">⏰</span>
                    <div>
                      <strong>Time</strong>
                      <span>{event.time}</span>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">📍</span>
                    <div>
                      <strong>Venue</strong>
                      <span>{event.venue}</span>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">👥</span>
                    <div>
                      <strong>Team Size</strong>
                      <span>{event.teamSize}</span>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">🏆</span>
                    <div>
                      <strong>Prize</strong>
                      <span>{event.prize}</span>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">📧</span>
                    <div>
                      <strong>Contact</strong>
                      <span>{event.contact}</span>
                    </div>
                  </li>
                </ul>
                <Link to="/register" className="btn btn-primary sidebar-btn">
                  Register Now
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default EventDetail;
