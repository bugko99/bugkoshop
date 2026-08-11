const fs = require('fs');
const path = require('path');
const { INITIAL_HARVESTERS, INITIAL_BOOKINGS } = require('./mockData');

const DB_FILE = path.join(__dirname, 'rice_harvester_db.json');

// Initialize Database file if not exists
function initDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initialData = {
      harvesters: INITIAL_HARVESTERS,
      bookings: INITIAL_BOOKINGS
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf8');
  }
}

// Helper to read DB
function readDb() {
  initDb();
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file:', err);
    return { harvesters: INITIAL_HARVESTERS, bookings: INITIAL_BOOKINGS };
  }
}

// Helper to write DB
function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing database file:', err);
    return false;
  }
}

// Harvesters
function getAllHarvesters() {
  return readDb().harvesters || [];
}

function getHarvesterById(id) {
  const harvesters = getAllHarvesters();
  return harvesters.find(h => h.id === id);
}

function saveOrUpdateHarvester(harvester) {
  const db = readDb();
  const index = db.harvesters.findIndex(h => h.id === harvester.id);
  if (index >= 0) {
    db.harvesters[index] = harvester;
  } else {
    db.harvesters.unshift(harvester);
  }
  writeDb(db);
  return db.harvesters;
}

function updateHarvesterStatus(id, status) {
  const db = readDb();
  const index = db.harvesters.findIndex(h => h.id === id);
  if (index >= 0) {
    db.harvesters[index].status = status;
    writeDb(db);
  }
  return db.harvesters;
}

function deleteHarvester(id) {
  const db = readDb();
  db.harvesters = db.harvesters.filter(h => h.id !== id);
  writeDb(db);
  return db.harvesters;
}

// Bookings
function getAllBookings() {
  return readDb().bookings || [];
}

function createBooking(bookingData) {
  const db = readDb();
  const count = db.bookings.length + 1;
  const yearStr = new Date().getFullYear();
  const monthStr = String(new Date().getMonth() + 1).padStart(2, '0');

  const newBooking = {
    ...bookingData,
    id: `bk-${Date.now()}`,
    bookingCode: `BK-${yearStr}${monthStr}-${String(count).padStart(3, '0')}`,
    createdAt: new Date().toISOString().split('T')[0],
    status: 'pending'
  };

  db.bookings.unshift(newBooking);

  // Automatically set harvester status to booked
  const hIndex = db.harvesters.findIndex(h => h.id === bookingData.harvesterId);
  if (hIndex >= 0) {
    db.harvesters[hIndex].status = 'booked';
  }

  writeDb(db);
  return { booking: newBooking, bookings: db.bookings };
}

function updateBookingStatus(id, status) {
  const db = readDb();
  const index = db.bookings.findIndex(b => b.id === id);
  if (index >= 0) {
    db.bookings[index].status = status;

    // If completed or cancelled, make harvester available again
    if (status === 'completed' || status === 'cancelled') {
      const hId = db.bookings[index].harvesterId;
      const hIndex = db.harvesters.findIndex(h => h.id === hId);
      if (hIndex >= 0 && db.harvesters[hIndex].status === 'booked') {
        db.harvesters[hIndex].status = 'available';
      }
    }

    writeDb(db);
  }
  return db.bookings;
}

// Summary Statistics
function getFleetStats() {
  const harvesters = getAllHarvesters();
  const bookings = getAllBookings();

  const totalHarvesters = harvesters.length;
  const availableCount = harvesters.filter(h => h.status === 'available').length;
  const bookedCount = harvesters.filter(h => h.status === 'booked').length;
  const maintenanceCount = harvesters.filter(h => h.status === 'maintenance').length;

  const totalBookings = bookings.length;
  const totalHarvestedRai = bookings.reduce((sum, b) => sum + (b.status !== 'cancelled' ? b.areaRai : 0), 0);
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.status !== 'cancelled' ? b.totalPrice : 0), 0);

  return {
    totalHarvesters,
    availableCount,
    bookedCount,
    maintenanceCount,
    totalBookings,
    totalHarvestedRai,
    totalRevenue
  };
}

// Reset Database
function resetDb() {
  const initialData = {
    harvesters: INITIAL_HARVESTERS,
    bookings: INITIAL_BOOKINGS
  };
  writeDb(initialData);
  return initialData;
}

module.exports = {
  initDb,
  getAllHarvesters,
  getHarvesterById,
  saveOrUpdateHarvester,
  updateHarvesterStatus,
  deleteHarvester,
  getAllBookings,
  createBooking,
  updateBookingStatus,
  getFleetStats,
  resetDb
};
