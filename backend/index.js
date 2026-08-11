const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Initialize database
db.initDb();

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Rice Harvester Backend REST API',
    timestamp: new Date().toISOString()
  });
});

// 2. Harvester APIs
app.get('/api/harvesters', (req, res) => {
  const harvesters = db.getAllHarvesters();
  res.json(harvesters);
});

app.get('/api/harvesters/:id', (req, res) => {
  const harvester = db.getHarvesterById(req.params.id);
  if (!harvester) {
    return res.status(404).json({ error: 'Harvester not found' });
  }
  res.json(harvester);
});

app.post('/api/harvesters', (req, res) => {
  const harvesterData = req.body;
  if (!harvesterData || !harvesterData.name || !harvesterData.code) {
    return res.status(400).json({ error: 'Missing required harvester fields' });
  }
  const updatedList = db.saveOrUpdateHarvester(harvesterData);
  res.status(201).json(updatedList);
});

app.patch('/api/harvesters/:id/status', (req, res) => {
  const { status } = req.body;
  if (!status || !['available', 'booked', 'maintenance'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }
  const updatedList = db.updateHarvesterStatus(req.params.id, status);
  res.json(updatedList);
});

app.delete('/api/harvesters/:id', (req, res) => {
  const updatedList = db.deleteHarvester(req.params.id);
  res.json(updatedList);
});

// 3. Booking APIs
app.get('/api/bookings', (req, res) => {
  const bookings = db.getAllBookings();
  res.json(bookings);
});

app.post('/api/bookings', (req, res) => {
  const bookingData = req.body;
  if (!bookingData || !bookingData.harvesterId || !bookingData.farmerName || !bookingData.farmerPhone) {
    return res.status(400).json({ error: 'Missing required booking fields' });
  }

  const result = db.createBooking(bookingData);
  res.status(201).json(result);
});

app.patch('/api/bookings/:id/status', (req, res) => {
  const { status } = req.body;
  if (!status || !['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Invalid booking status value' });
  }
  const updatedList = db.updateBookingStatus(req.params.id, status);
  res.json(updatedList);
});

// 4. Statistics API
app.get('/api/stats', (req, res) => {
  const stats = db.getFleetStats();
  res.json(stats);
});

// 5. Reset Database API
app.post('/api/reset', (req, res) => {
  const resetData = db.resetDb();
  res.json({ message: 'Database reset successfully', ...resetData });
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🌾 Rice Harvester REST API Server running on port ${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`==================================================`);
});
