import { Link } from 'react-router-dom';
import './EventCard.css';

function EventCard({ event }) {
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
    <article className="event-card card">
      <div className="event-card-header">
        <span className={`badge ${getCategoryClass(event.category)}`}>
          {event.category}
        </span>
        <span className="event-prize">{event.prize}</span>
      </div>

      <h3 className="event-card-title">{event.name}</h3>

      <p className="event-card-description">
        {event.description.length > 120
          ? `${event.description.substring(0, 120)}...`
          : event.description}
      </p>

      <div className="event-card-meta">
        <div className="meta-item">
          <span className="meta-icon">📅</span>
          <span>{event.date}</span>
        </div>
        <div className="meta-item">
          <span className="meta-icon">⏰</span>
          <span>{event.time}</span>
        </div>
        <div className="meta-item">
          <span className="meta-icon">👥</span>
          <span>{event.teamSize}</span>
        </div>
      </div>

      <Link to={`/events/${event.id}`} className="btn btn-secondary event-card-btn">
        View Details
      </Link>
    </article>
  );
}

export default EventCard;
