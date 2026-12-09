import { sponsors } from '../data/events';
import './Sponsors.css';

function Sponsors() {
  const titleSponsors = sponsors.filter(s => s.tier === 'Title Sponsor');
  const goldSponsors = sponsors.filter(s => s.tier === 'Gold Sponsor');
  const silverSponsors = sponsors.filter(s => s.tier === 'Silver Sponsor');
  const bronzeSponsors = sponsors.filter(s => s.tier === 'Bronze Sponsor');

  return (
    <main className="sponsors-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Our Sponsors</h1>
          <p className="page-subtitle">
            RoboFiesta is made possible by these amazing partners
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Title Sponsors */}
          {titleSponsors.length > 0 && (
            <div className="sponsor-tier">
              <h2 className="tier-title title-tier">Title Sponsor</h2>
              <div className="sponsor-row title-row">
                {titleSponsors.map((sponsor, index) => (
                  <div key={index} className="sponsor-item title-item card">
                    <span className="sponsor-logo-big">{sponsor.logo}</span>
                    <span className="sponsor-name-big">{sponsor.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gold Sponsors */}
          {goldSponsors.length > 0 && (
            <div className="sponsor-tier">
              <h2 className="tier-title gold-tier">Gold Sponsors</h2>
              <div className="sponsor-row gold-row">
                {goldSponsors.map((sponsor, index) => (
                  <div key={index} className="sponsor-item gold-item card">
                    <span className="sponsor-logo-medium">{sponsor.logo}</span>
                    <span className="sponsor-name-medium">{sponsor.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Silver Sponsors */}
          {silverSponsors.length > 0 && (
            <div className="sponsor-tier">
              <h2 className="tier-title silver-tier">Silver Sponsors</h2>
              <div className="sponsor-row silver-row">
                {silverSponsors.map((sponsor, index) => (
                  <div key={index} className="sponsor-item silver-item card">
                    <span className="sponsor-logo-small">{sponsor.logo}</span>
                    <span className="sponsor-name-small">{sponsor.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bronze Sponsors */}
          {bronzeSponsors.length > 0 && (
            <div className="sponsor-tier">
              <h2 className="tier-title bronze-tier">Bronze Sponsors</h2>
              <div className="sponsor-row bronze-row">
                {bronzeSponsors.map((sponsor, index) => (
                  <div key={index} className="sponsor-item bronze-item card">
                    <span className="sponsor-logo-small">{sponsor.logo}</span>
                    <span className="sponsor-name-small">{sponsor.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Become a Sponsor */}
          <div className="become-sponsor card">
            <h2>Become a Sponsor</h2>
            <p>
              Partner with RoboFiesta and connect with the next generation of tech innovators.
            </p>
            <p className="sponsor-benefits">
              [PLACEHOLDER: Add sponsorship benefits and tiers]
            </p>
            <a href="mailto:sponsors@robofiesta.com" className="btn btn-primary">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Sponsors;
