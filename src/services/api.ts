import type { Harvester, Booking, HarvesterStatus, BookingStatus, FleetStatsSummary } from '../types';

const API_BASE = 'http://localhost:5000/api';

// Health Check
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const res = await fetch(`${API_BASE}/health`, { method: 'GET' });
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === 'ok';
  } catch (err) {
    return false;
  }
};

// Harvester API Calls
export const fetchHarvesters = async (): Promise<Harvester[]> => {
  const res = await fetch(`${API_BASE}/harvesters`);
  if (!res.ok) throw new Error('Failed to fetch harvesters');
  return res.json();
};

export const saveHarvesterApi = async (harvester: Harvester): Promise<Harvester[]> => {
  const res = await fetch(`${API_BASE}/harvesters`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(harvester),
  });
  if (!res.ok) throw new Error('Failed to save harvester');
  return res.json();
};

export const updateHarvesterStatusApi = async (id: string, status: HarvesterStatus): Promise<Harvester[]> => {
  const res = await fetch(`${API_BASE}/harvesters/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update harvester status');
  return res.json();
};

export const deleteHarvesterApi = async (id: string): Promise<Harvester[]> => {
  const res = await fetch(`${API_BASE}/harvesters/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete harvester');
  return res.json();
};

// Booking API Calls
export const fetchBookings = async (): Promise<Booking[]> => {
  const res = await fetch(`${API_BASE}/bookings`);
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
};

export const createBookingApi = async (
  bookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'status'>
): Promise<{ booking: Booking; bookings: Booking[] }> => {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData),
  });
  if (!res.ok) throw new Error('Failed to create booking');
  return res.json();
};

export const updateBookingStatusApi = async (id: string, status: BookingStatus): Promise<Booking[]> => {
  const res = await fetch(`${API_BASE}/bookings/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update booking status');
  return res.json();
};

// Summary Statistics
export const fetchFleetStatsApi = async (): Promise<FleetStatsSummary> => {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
};

// Reset Database API
export const resetDatabaseApi = async (): Promise<{ harvesters: Harvester[]; bookings: Booking[] }> => {
  const res = await fetch(`${API_BASE}/reset`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to reset database');
  return res.json();
};
