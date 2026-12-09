import { useState } from 'react';
import { Link } from 'react-router-dom';
import { schedule, events } from '../data/events';
import './Schedule.css';

function Schedule() {
  const days = Object.keys(schedule);
  const [activeDay, setActiveDay] = useState(days[0]);

  const getEventByName = (name) => {
    return events.find(e => e.name === name);
  };

  return (
    <main className="schedule-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Schedule</h1>
          <p className="page-subtitle">
            Plan your RoboFiesta experience
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Day Tabs */}
          <div className="day-tabs" role="tablist">
            {days.map((day, index) => (
              <button
                key={day}
                className={`day-tab ${activeDay === day ? 'active' : ''}`}
                onClick={() => setActiveDay(day)}
                role="tab"
                aria-selected={activeDay === day}
              >
                <span className="day-number">Day {index + 1}</span>
                <span className="day-date">{day.split(' - ')[1]}</span>
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div className="timeline">
            {schedule[activeDay].map((item, index) => {
              const linkedEvent = getEventByName(item.event);
              return (
                <div key={index} className="timeline-item">
                  <div className="timeline-time">
                    <span className="time">{item.time}</span>
                  </div>
                  <div className="timeline-marker">
                    <div className="marker-dot"></div>
                    {index < schedule[activeDay].length - 1 && (
                      <div className="marker-line"></div>
                    )}
                  </div>
                  <div className="timeline-content card">
                    <h3 className="timeline-title">{item.event}</h3>
                    <div className="timeline-venue">
                      <span className="venue-icon">📍</span>
                      {item.venue}
                    </div>
                    {linkedEvent && (
                      <Link
                        to={`/events/${linkedEvent.id}`}
                        className="timeline-link"
                      >
                        View Details →
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Schedule;
