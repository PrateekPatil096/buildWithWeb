const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/robofiesta';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Registration Schema
const registrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  college: { type: String, required: true },
  year: { type: String, required: true },
  event: { type: String, required: true },
  teamName: { type: String },
  teamSize: { type: String },
  experience: { type: String },
  registeredAt: { type: Date, default: Date.now }
});

const Registration = mongoose.model('Registration', registrationSchema);

// API Routes

// POST - Create new registration
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, phone, college, year, event, teamName, teamSize, experience } = req.body;

    // Check if already registered for this event
    const existing = await Registration.findOne({ email, event });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this event'
      });
    }

    // Create new registration
    const registration = new Registration({
      name, email, phone, college, year, event, teamName, teamSize, experience
    });

    await registration.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      data: registration
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again.'
    });
  }
});

// GET - Get all registrations (for admin)
app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ registeredAt: -1 });
    res.json({ success: true, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET - Get registrations by event
app.get('/api/registrations/:event', async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.event });
    res.json({ success: true, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET - Get registration count
app.get('/api/stats', async (req, res) => {
  try {
    const total = await Registration.countDocuments();
    const byEvent = await Registration.aggregate([
      { $group: { _id: '$event', count: { $sum: 1 } } }
    ]);
    res.json({ success: true, total, byEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'RoboFiesta API is running' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
