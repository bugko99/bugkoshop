import { useState, useEffect } from 'react';
import type { Harvester, Booking, HarvesterStatus, BookingStatus } from './types';

import {
  checkBackendHealth,
  fetchHarvesters,
  saveHarvesterApi,
  updateHarvesterStatusApi,
  deleteHarvesterApi,
  fetchBookings,
  createBookingApi,
  updateBookingStatusApi,
  resetDatabaseApi,
} from './services/api';

import {
  getHarvesters as getLocalHarvesters,
  saveHarvester as saveLocalHarvester,
  updateHarvesterStatus as updateLocalHarvesterStatus,
  deleteHarvester as deleteLocalHarvester,
  getBookings as getLocalBookings,
  createBooking as createLocalBooking,
  updateBookingStatus as updateLocalBookingStatus,
  resetToDemoData as resetLocalDemoData,
} from './services/storage';

import { Navbar } from './components/Navbar';
import { FleetStats } from './components/FleetStats';
import { HarvesterCard } from './components/HarvesterCard';
import { HarvesterDetailModal } from './components/HarvesterDetailModal';
import { BookingModal } from './components/BookingModal';
import { BookingReceiptModal } from './components/BookingReceiptModal';
import { ScheduleCalendar } from './components/ScheduleCalendar';
import { AdminFleetManager } from './components/AdminFleetManager';
import { AdminBookingManager } from './components/AdminBookingManager';
import { AdminLoginModal } from './components/AdminLoginModal';

import { PackageCheck, Truck, Sprout, Lock } from 'lucide-react';

export function App() {
  const [harvesters, setHarvesters] = useState<Harvester[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<'fleet' | 'calendar' | 'admin'>('fleet');
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  // Filters
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<'all' | 'bagger' | 'hopper'>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [searchLocation, setSearchLocation] = useState<string>('');

  // Modals
  const [detailHarvester, setDetailHarvester] = useState<Harvester | null>(null);
  const [bookingHarvester, setBookingHarvester] = useState<Harvester | null>(null);
  const [newlyCreatedBooking, setNewlyCreatedBooking] = useState<{ booking: Booking; harvester: Harvester } | null>(null);

  // Refresh data from API or Local fallback
  const refreshData = async () => {
    const isHealthy = await checkBackendHealth();
    setIsBackendConnected(isHealthy);

    if (isHealthy) {
      try {
        const [hList, bList] = await Promise.all([
          fetchHarvesters(),
          fetchBookings(),
        ]);
        setHarvesters(hList);
        setBookings(bList);
      } catch (err) {
        console.error('Error fetching from API, using local fallback:', err);
        setHarvesters(getLocalHarvesters());
        setBookings(getLocalBookings());
      }
    } else {
      setHarvesters(getLocalHarvesters());
      setBookings(getLocalBookings());
    }
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 10000); // Poll health status
    return () => clearInterval(interval);
  }, []);

  // Compute stats dynamically from state
  const stats = {
    totalHarvesters: harvesters.length,
    availableCount: harvesters.filter(h => h.status === 'available').length,
    bookedCount: harvesters.filter(h => h.status === 'booked').length,
    maintenanceCount: harvesters.filter(h => h.status === 'maintenance').length,
    totalBookings: bookings.length,
    totalHarvestedRai: bookings.reduce((sum, b) => sum + (b.status !== 'cancelled' ? b.areaRai : 0), 0),
    totalRevenue: bookings.reduce((sum, b) => sum + (b.status !== 'cancelled' ? b.totalPrice : 0), 0),
  };

  // Reset Data
  const handleResetData = async () => {
    if (window.confirm('คุณต้องการรีเซ็ตฐานข้อมูลเป็นข้อมูลสาธิตเริ่มต้นหรือไม่?')) {
      if (isBackendConnected) {
        try {
          const res = await resetDatabaseApi();
          setHarvesters(res.harvesters);
          setBookings(res.bookings);
        } catch (err) {
          const { harvesters: h, bookings: b } = resetLocalDemoData();
          setHarvesters(h);
          setBookings(b);
        }
      } else {
        const { harvesters: h, bookings: b } = resetLocalDemoData();
        setHarvesters(h);
        setBookings(b);
      }
      setSelectedStatusFilter('all');
      setSelectedTypeFilter('all');
    }
  };

  // Status & Fleet Operations
  const handleUpdateHarvesterStatus = async (id: string, status: HarvesterStatus) => {
    if (isBackendConnected) {
      try {
        const updated = await updateHarvesterStatusApi(id, status);
        setHarvesters(updated);
      } catch (err) {
        const updated = updateLocalHarvesterStatus(id, status);
        setHarvesters(updated);
      }
    } else {
      const updated = updateLocalHarvesterStatus(id, status);
      setHarvesters(updated);
    }
  };

  const handleSaveHarvester = async (harvester: Harvester) => {
    if (isBackendConnected) {
      try {
        const updated = await saveHarvesterApi(harvester);
        setHarvesters(updated);
      } catch (err) {
        const updated = saveLocalHarvester(harvester);
        setHarvesters(updated);
      }
    } else {
      const updated = saveLocalHarvester(harvester);
      setHarvesters(updated);
    }
  };

  const handleDeleteHarvester = async (id: string) => {
    if (isBackendConnected) {
      try {
        const updated = await deleteHarvesterApi(id);
        setHarvesters(updated);
      } catch (err) {
        const updated = deleteLocalHarvester(id);
        setHarvesters(updated);
      }
    } else {
      const updated = deleteLocalHarvester(id);
      setHarvesters(updated);
    }
  };

  // Booking Submit
  const handleBookingSubmit = async (bookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'status'>) => {
    const targetHarvester = harvesters.find(h => h.id === bookingData.harvesterId);
    if (!targetHarvester) return;

    if (isBackendConnected) {
      try {
        const { booking, bookings: updatedBookings } = await createBookingApi(bookingData);
        setBookings(updatedBookings);
        await refreshData();
        setBookingHarvester(null);
        setNewlyCreatedBooking({ booking, harvester: targetHarvester });
      } catch (err) {
        const { booking, allBookings } = createLocalBooking(bookingData);
        setBookings(allBookings);
        setHarvesters(getLocalHarvesters());
        setBookingHarvester(null);
        setNewlyCreatedBooking({ booking, harvester: targetHarvester });
      }
    } else {
      const { booking, allBookings } = createLocalBooking(bookingData);
      setBookings(allBookings);
      setHarvesters(getLocalHarvesters());
      setBookingHarvester(null);
      setNewlyCreatedBooking({ booking, harvester: targetHarvester });
    }
  };

  // Booking Status Update
  const handleUpdateBookingStatus = async (id: string, status: BookingStatus) => {
    if (isBackendConnected) {
      try {
        const updated = await updateBookingStatusApi(id, status);
        setBookings(updated);
        await refreshData();
      } catch (err) {
        const updated = updateLocalBookingStatus(id, status);
        setBookings(updated);
      }
    } else {
      const updated = updateLocalBookingStatus(id, status);
      setBookings(updated);
    }
  };

  // Filtered harvesters
  const filteredHarvesters = harvesters.filter((h) => {
    const matchesType = selectedTypeFilter === 'all' || h.type === selectedTypeFilter;
    const matchesStatus = selectedStatusFilter === 'all' || h.status === selectedStatusFilter;
    const matchesLoc = !searchLocation || h.location.toLowerCase().includes(searchLocation.toLowerCase()) || h.name.toLowerCase().includes(searchLocation.toLowerCase());
    return matchesType && matchesStatus && matchesLoc;
  });

  // Admin tab click handler
  const handleAdminTabClick = () => {
    if (userRole === 'admin') {
      setActiveTab('admin');
    } else {
      setShowAdminLogin(true);
    }
  };

  // Admin login success
  const handleAdminLoginSuccess = () => {
    setUserRole('admin');
    setShowAdminLogin(false);
    setActiveTab('admin');
  };

  // Admin logout
  const handleLogout = () => {
    setUserRole('user');
    if (activeTab === 'admin') setActiveTab('fleet');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#0f172a' }}>
      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetData={handleResetData}
        bookingCount={bookings.filter(b => b.status === 'confirmed' || b.status === 'in_progress').length}
        isBackendConnected={isBackendConnected}
        userRole={userRole}
        onAdminTabClick={handleAdminTabClick}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem', width: '100%', flex: 1 }}>
        {/* Top Summary Metric Cards */}
        <FleetStats
          stats={stats}
          selectedStatusFilter={selectedStatusFilter}
          onSelectStatusFilter={setSelectedStatusFilter}
        />

        {/* View Tab 1: Farmer View (Fleet Grid & Booking) */}
        {activeTab === 'fleet' && (
          <div>
            {/* Filter Bar & Controls */}
            <div className="glass-card" style={{
              padding: '1.1rem',
              borderRadius: '16px',
              marginBottom: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              {/* Type Switcher Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500, marginRight: '0.25rem' }}>
                  ประเภทรถเกี่ยว:
                </span>
                <button
                  onClick={() => setSelectedTypeFilter('all')}
                  className={`btn ${selectedTypeFilter === 'all' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.825rem' }}
                >
                  ทั้งหมด ({harvesters.length})
                </button>
                <button
                  onClick={() => setSelectedTypeFilter('bagger')}
                  className={`btn ${selectedTypeFilter === 'bagger' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.825rem' }}
                >
                  <PackageCheck size={15} />
                  รถเกี่ยวแบบกระสอบ ({harvesters.filter(h => h.type === 'bagger').length})
                </button>
                <button
                  onClick={() => setSelectedTypeFilter('hopper')}
                  className={`btn ${selectedTypeFilter === 'hopper' ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.825rem' }}
                >
                  <Truck size={15} />
                  รถเกี่ยวแบบอุ้ม ({harvesters.filter(h => h.type === 'hopper').length})
                </button>
              </div>

              {/* Location / Keyword Search Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="ค้นหาชื่อรุ่น หรือ จังหวัด/อำเภอ..."
                  style={{ fontSize: '0.85rem', width: '230px', padding: '0.45rem 0.75rem' }}
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
                {(selectedStatusFilter !== 'all' || selectedTypeFilter !== 'all' || searchLocation) && (
                  <button
                    onClick={() => {
                      setSelectedStatusFilter('all');
                      setSelectedTypeFilter('all');
                      setSearchLocation('');
                    }}
                    className="btn btn-outline"
                    style={{ fontSize: '0.8rem', padding: '0.45rem 0.65rem' }}
                  >
                    ล้างการกรอง
                  </button>
                )}
              </div>
            </div>

            {/* Harvester Cards Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.5rem',
            }}>
              {filteredHarvesters.map((harvester) => (
                <HarvesterCard
                  key={harvester.id}
                  harvester={harvester}
                  onBook={(h) => setBookingHarvester(h)}
                  onViewDetails={(h) => setDetailHarvester(h)}
                />
              ))}
            </div>

            {filteredHarvesters.length === 0 && (
              <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
                <Sprout size={48} color="#64748b" style={{ margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontSize: '1.2rem', color: '#f8fafc', marginBottom: '0.4rem' }}>
                  ไม่พบรถเกี่ยวข้าวตามเงื่อนไขที่กรอง
                </h3>
                <p style={{ fontSize: '0.9rem' }}>
                  ลองเปลี่ยนเงื่อนไขการค้นหาหรือกด "ล้างการกรอง" เพื่อแสดงกองรถเกี่ยวทั้งหมด
                </p>
              </div>
            )}
          </div>
        )}

        {/* View Tab 2: Calendar Schedule */}
        {activeTab === 'calendar' && (
          <ScheduleCalendar
            harvesters={harvesters}
            bookings={bookings}
          />
        )}

        {/* View Tab 3: Admin & Fleet Manager (Admin only) */}
        {activeTab === 'admin' && userRole === 'admin' && (
          <div>
            <AdminFleetManager
              harvesters={harvesters}
              onUpdateStatus={handleUpdateHarvesterStatus}
              onSaveHarvester={handleSaveHarvester}
              onDeleteHarvester={handleDeleteHarvester}
            />

            <AdminBookingManager
              bookings={bookings}
              harvesters={harvesters}
              onUpdateBookingStatus={handleUpdateBookingStatus}
            />
          </div>
        )}

        {/* Fallback: if somehow in admin tab without permission */}
        {activeTab === 'admin' && userRole !== 'admin' && (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
            <Lock size={48} color="#64748b" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.2rem', color: '#f8fafc', marginBottom: '0.4rem' }}>
              เข้าถึงได้เฉพาะผู้ดูแลระบบ
            </h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              หน้าจัดการระบบสำหรับเจ้าของรถเกี่ยวข้าวเท่านั้น
            </p>
            <button className="btn btn-gold" onClick={() => setShowAdminLogin(true)}>
              <Lock size={17} />
              เข้าสู่ระบบผู้ดูแล
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        background: '#0a0f1d',
        borderTop: '1px solid #1e293b',
        padding: '1.5rem',
        textAlign: 'center',
        color: '#64748b',
        fontSize: '0.85rem',
        marginTop: '3rem',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <strong style={{ color: '#cbd5e1' }}>Rice Harvest Hub Full-Stack</strong> — REST API Backend (Port 5000) & React Frontend (Port 5173)
          </div>
          <div>
            รองรับรถเกี่ยวแบบกระสอบ & แบบอุ้ม | 🟢ว่าง 🟡ไม่ว่าง 🔴ซ่อมแซม
          </div>
        </div>
      </footer>

      {/* Modals */}
      <HarvesterDetailModal
        harvester={detailHarvester}
        onClose={() => setDetailHarvester(null)}
        onBook={(h) => {
          setDetailHarvester(null);
          setBookingHarvester(h);
        }}
      />

      <BookingModal
        harvester={bookingHarvester}
        existingBookings={bookings}
        onClose={() => setBookingHarvester(null)}
        onSubmitBooking={handleBookingSubmit}
      />

      <BookingReceiptModal
        booking={newlyCreatedBooking?.booking || null}
        harvester={newlyCreatedBooking?.harvester || null}
        onClose={() => setNewlyCreatedBooking(null)}
      />

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <AdminLoginModal
          onClose={() => setShowAdminLogin(false)}
          onLoginSuccess={handleAdminLoginSuccess}
        />
      )}
    </div>
  );
}

export default App;
