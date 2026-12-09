import { useState } from 'react';
import { events } from '../data/events';
import EventCard from '../components/EventCard';
import './Events.css';

function Events() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', ...new Set(events.map(e => e.category))];

  const filteredEvents = events.filter(event => {
    const matchesCategory = filter === 'all' || event.category === filter;
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="events-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Events</h1>
          <p className="page-subtitle">
            Explore competitions, workshops, and talks at RoboFiesta 2027
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div className="events-filters">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search events"
              />
              <span className="search-icon">🔍</span>
            </div>
            <div className="filter-tabs" role="tablist">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-tab ${filter === category ? 'active' : ''}`}
                  onClick={() => setFilter(category)}
                  role="tab"
                  aria-selected={filter === category}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-3">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <h3>No events found</h3>
              <p>Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Events;
