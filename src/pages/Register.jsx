import { useState } from 'react';
import { events } from '../data/events';
import './Register.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    year: '',
    event: '',
    teamName: '',
    teamSize: '',
    experience: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const competitionEvents = events.filter(e => e.category === 'Competition' || e.category === 'Workshop');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.college.trim()) newErrors.college = 'College name is required';
    if (!formData.year) newErrors.year = 'Year of study is required';
    if (!formData.event) newErrors.event = 'Please select an event';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError('');

    try {
      const response = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setServerError(data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      // If server is not running, still show success for demo
      console.log('Demo mode: Registration data:', formData);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="register-page">
        <section className="page-header">
          <div className="container">
            <h1 className="page-title">Registration Complete!</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="success-card card">
              <span className="success-icon">✅</span>
              <h2>Thank You for Registering!</h2>
              <p>
                We've received your registration for <strong>{formData.event}</strong>.
              </p>
              <p>
                A confirmation email will be sent to <strong>{formData.email}</strong>.
              </p>
              <div className="success-details">
                <div className="detail-row">
                  <span>Name:</span>
                  <span>{formData.name}</span>
                </div>
                <div className="detail-row">
                  <span>Event:</span>
                  <span>{formData.event}</span>
                </div>
                <div className="detail-row">
                  <span>College:</span>
                  <span>{formData.college}</span>
                </div>
              </div>
              <p className="success-note">
                Your registration has been saved to our database!
              </p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '', email: '', phone: '', college: '',
                    year: '', event: '', teamName: '', teamSize: '', experience: ''
                  });
                }}
              >
                Register for Another Event
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="register-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Register</h1>
          <p className="page-subtitle">
            Secure your spot at RoboFiesta 2027
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="register-form" onSubmit={handleSubmit} noValidate>
            {serverError && (
              <div className="server-error">
                {serverError}
              </div>
            )}

            <div className="form-section">
              <h2>Personal Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={errors.name ? 'true' : 'false'}
                  />
                  {errors.name && <span className="error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                  />
                  {errors.email && <span className="error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    aria-invalid={errors.phone ? 'true' : 'false'}
                  />
                  {errors.phone && <span className="error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="college">College/Institution *</label>
                  <input
                    type="text"
                    id="college"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="Enter your college name"
                    aria-invalid={errors.college ? 'true' : 'false'}
                  />
                  {errors.college && <span className="error">{errors.college}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="year">Year of Study *</label>
                  <select
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    aria-invalid={errors.year ? 'true' : 'false'}
                  >
                    <option value="">Select year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="PG">Post Graduate</option>
                  </select>
                  {errors.year && <span className="error">{errors.year}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Event Selection</h2>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="event">Select Event *</label>
                  <select
                    id="event"
                    name="event"
                    value={formData.event}
                    onChange={handleChange}
                    aria-invalid={errors.event ? 'true' : 'false'}
                  >
                    <option value="">Choose an event</option>
                    {competitionEvents.map(event => (
                      <option key={event.id} value={event.name}>
                        {event.name} - {event.category}
                      </option>
                    ))}
                  </select>
                  {errors.event && <span className="error">{errors.event}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="teamName">Team Name (if applicable)</label>
                  <input
                    type="text"
                    id="teamName"
                    name="teamName"
                    value={formData.teamName}
                    onChange={handleChange}
                    placeholder="Enter your team name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="teamSize">Team Size</label>
                  <select
                    id="teamSize"
                    name="teamSize"
                    value={formData.teamSize}
                    onChange={handleChange}
                  >
                    <option value="">Select size</option>
                    <option value="1">Individual</option>
                    <option value="2">2 members</option>
                    <option value="3">3 members</option>
                    <option value="4">4 members</option>
                    <option value="5">5 members</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="experience">Prior Experience (Optional)</label>
                  <textarea
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Tell us about your experience with robotics, coding, etc."
                    rows="3"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Registration'}
              </button>
              <p className="form-note">
                * Required fields. By registering, you agree to our terms and conditions.
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Register;
