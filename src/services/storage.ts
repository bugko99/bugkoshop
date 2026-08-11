import type { Harvester, Booking, HarvesterStatus, BookingStatus, FleetStatsSummary } from '../types';
import { INITIAL_HARVESTERS, INITIAL_BOOKINGS } from '../data/mockHarvesters';

const STORAGE_KEYS = {
  HARVESTERS: 'rice_harvester_fleet_v1',
  BOOKINGS: 'rice_harvester_bookings_v1',
};

// Initialize LocalStorage with seed data if empty
export const initializeStorage = (): void => {
  if (!localStorage.getItem(STORAGE_KEYS.HARVESTERS)) {
    localStorage.setItem(STORAGE_KEYS.HARVESTERS, JSON.stringify(INITIAL_HARVESTERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
  }
};

// Harvester Operations
export const getHarvesters = (): Harvester[] => {
  initializeStorage();
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HARVESTERS);
    return data ? JSON.parse(data) : INITIAL_HARVESTERS;
  } catch (err) {
    console.error('Error reading harvesters:', err);
    return INITIAL_HARVESTERS;
  }
};

export const saveHarvester = (harvester: Harvester): Harvester[] => {
  const current = getHarvesters();
  const index = current.findIndex(h => h.id === harvester.id);
  let updated: Harvester[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = harvester;
  } else {
    updated = [harvester, ...current];
  }
  localStorage.setItem(STORAGE_KEYS.HARVESTERS, JSON.stringify(updated));
  return updated;
};

export const updateHarvesterStatus = (id: string, status: HarvesterStatus): Harvester[] => {
  const current = getHarvesters();
  const updated = current.map(h => h.id === id ? { ...h, status } : h);
  localStorage.setItem(STORAGE_KEYS.HARVESTERS, JSON.stringify(updated));
  return updated;
};

export const deleteHarvester = (id: string): Harvester[] => {
  const current = getHarvesters();
  const updated = current.filter(h => h.id !== id);
  localStorage.setItem(STORAGE_KEYS.HARVESTERS, JSON.stringify(updated));
  return updated;
};

// Booking Operations
export const getBookings = (): Booking[] => {
  initializeStorage();
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return data ? JSON.parse(data) : INITIAL_BOOKINGS;
  } catch (err) {
    console.error('Error reading bookings:', err);
    return INITIAL_BOOKINGS;
  }
};

export const createBooking = (
  newBookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'status'>
): { booking: Booking; allBookings: Booking[] } => {
  const current = getBookings();
  const count = current.length + 1;
  const yearStr = new Date().getFullYear();
  const monthStr = String(new Date().getMonth() + 1).padStart(2, '0');
  
  const booking: Booking = {
    ...newBookingData,
    id: `bk-${Date.now()}`,
    bookingCode: `BK-${yearStr}${monthStr}-${String(count).padStart(3, '0')}`,
    createdAt: new Date().toISOString().split('T')[0],
    status: 'pending',
  };

  const updated = [booking, ...current];
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));

  // Automatically update harvester status to 'booked' if booking is active
  updateHarvesterStatus(newBookingData.harvesterId, 'booked');

  return { booking, allBookings: updated };
};

export const updateBookingStatus = (id: string, status: BookingStatus): Booking[] => {
  const current = getBookings();
  const updated = current.map(b => b.id === id ? { ...b, status } : b);
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
  return updated;
};

// Get Summary Statistics
export const getFleetStats = (): FleetStatsSummary => {
  const harvesters = getHarvesters();
  const bookings = getBookings();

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
    totalRevenue,
  };
};

export const resetToDemoData = (): { harvesters: Harvester[]; bookings: Booking[] } => {
  localStorage.setItem(STORAGE_KEYS.HARVESTERS, JSON.stringify(INITIAL_HARVESTERS));
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
  return { harvesters: INITIAL_HARVESTERS, bookings: INITIAL_BOOKINGS };
};
