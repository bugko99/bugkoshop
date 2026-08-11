import { useState, type FC } from 'react';
import type { Harvester, Booking } from '../types';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';

interface ScheduleCalendarProps {
  harvesters: Harvester[];
  bookings: Booking[];
}

export const ScheduleCalendar: FC<ScheduleCalendarProps> = ({
  harvesters,
  bookings,
}) => {
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [filterHarvesterId, setFilterHarvesterId] = useState<string>('all');
  const [activeBookingDetail, setActiveBookingDetail] = useState<Booking | null>(null);

  // Month navigation
  const monthNames = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const prevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const nextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const filteredHarvesters = filterHarvesterId === 'all'
    ? harvesters
    : harvesters.filter(h => h.id === filterHarvesterId);

  // Helper to check if a harvester is booked on a specific date (YYYY-MM-DD)
  const getBookingForDate = (harvesterId: string, day: number): Booking | undefined => {
    const formattedMonth = String(selectedMonth + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateStr = `${selectedYear}-${formattedMonth}-${formattedDay}`;

    return bookings.find(b => {
      if (b.harvesterId !== harvesterId) return false;
      if (b.status === 'cancelled') return false;

      return dateStr >= b.startDate && dateStr <= b.endDate;
    });
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '20px' }}>
      {/* Calendar Header & Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem',
        borderBottom: '1px solid #334155',
        paddingBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.15)',
            color: '#34d399',
            padding: '0.6rem',
            borderRadius: '10px',
          }}>
            <CalendarIcon size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
              ปฏิทินตารางงานคิวเกี่ยวข้าว
            </h2>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', margin: 0 }}>
              ตรวจสอบวันว่างและคิวงานเกี่ยวข้าวของกองรถเกี่ยวทั้งหมด
            </p>
          </div>
        </div>

        {/* Month Selector & Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Harvester Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Filter size={16} color="#94a3b8" />
            <select
              className="form-select"
              style={{ fontSize: '0.85rem', padding: '0.45rem 0.75rem' }}
              value={filterHarvesterId}
              onChange={(e) => setFilterHarvesterId(e.target.value)}
            >
              <option value="all">รถเกี่ยวข้าวทั้งหมด ({harvesters.length} คัน)</option>
              {harvesters.map(h => (
                <option key={h.id} value={h.id}>
                  {h.code} - {h.name}
                </option>
              ))}
            </select>
          </div>

          {/* Month Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', background: '#0f172a', borderRadius: '10px', padding: '0.2rem', border: '1px solid #334155' }}>
            <button onClick={prevMonth} className="btn btn-outline" style={{ padding: '0.35rem 0.6rem', border: 'none' }}>
              <ChevronLeft size={18} />
            </button>
            <span style={{ fontSize: '0.925rem', fontWeight: 600, color: '#f8fafc', padding: '0 0.75rem', minWidth: '130px', textAlign: 'center' }}>
              {monthNames[selectedMonth]} {selectedYear + 543}
            </span>
            <button onClick={nextMonth} className="btn btn-outline" style={{ padding: '0.35rem 0.6rem', border: 'none' }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Status Legend */}
      <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.25rem', fontSize: '0.825rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981' }}></span>
          <span style={{ color: '#cbd5e1' }}>🟢 ว่างพร้อมเกี่ยว</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(245, 158, 11, 0.8)', border: '1px solid #f59e0b' }}></span>
          <span style={{ color: '#cbd5e1' }}>🟡 ติดงานเกี่ยวข้าว (Booked)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(239, 68, 68, 0.4)', border: '1px solid #ef4444' }}></span>
          <span style={{ color: '#cbd5e1' }}>🔴 ซ่อมบำรุง / งดรับงาน</span>
        </div>
      </div>

      {/* Calendar Matrix Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'center' }}>
          <thead>
            <tr>
              <th style={{
                padding: '0.75rem',
                background: '#0f172a',
                border: '1px solid #334155',
                color: '#94a3b8',
                textAlign: 'left',
                minWidth: '180px',
                position: 'sticky',
                left: 0,
                zIndex: 2,
              }}>
                คันรถเกี่ยวข้าว
              </th>
              {daysArray.map(day => (
                <th key={day} style={{
                  padding: '0.5rem 0.35rem',
                  background: '#0f172a',
                  border: '1px solid #334155',
                  color: day === new Date().getDate() && selectedMonth === new Date().getMonth() ? '#34d399' : '#94a3b8',
                  minWidth: '36px',
                }}>
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredHarvesters.map(harvester => (
              <tr key={harvester.id}>
                {/* Harvester Title Column */}
                <td style={{
                  padding: '0.75rem',
                  background: '#1e293b',
                  border: '1px solid #334155',
                  textAlign: 'left',
                  position: 'sticky',
                  left: 0,
                  zIndex: 2,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: '#f59e0b',
                      background: '#0f172a',
                      padding: '0.1rem 0.35rem',
                      borderRadius: '4px',
                    }}>
                      {harvester.code}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#f8fafc', fontSize: '0.825rem' }}>{harvester.name}</div>
                      <div style={{ fontSize: '0.7rem', color: harvester.type === 'bagger' ? '#38bdf8' : '#c084fc' }}>
                        {harvester.type === 'bagger' ? 'กระสอบ' : 'ถังอุ้ม'} • ฿{harvester.pricePerRai}/ไร่
                      </div>
                    </div>
                  </div>
                </td>

                {/* Day Matrix Cells */}
                {daysArray.map(day => {
                  if (harvester.status === 'maintenance') {
                    return (
                      <td key={day} style={{
                        border: '1px solid #334155',
                        background: 'rgba(239, 68, 68, 0.15)',
                        color: '#f87171',
                        fontSize: '0.7rem',
                      }}>
                        ✕
                      </td>
                    );
                  }

                  const booking = getBookingForDate(harvester.id, day);

                  if (booking) {
                    return (
                      <td
                        key={day}
                        onClick={() => setActiveBookingDetail(booking)}
                        title={`คลิกดูการจอง: ${booking.farmerName} (${booking.areaRai} ไร่)`}
                        style={{
                          border: '1px solid #334155',
                          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                          color: '#ffffff',
                          cursor: 'pointer',
                          fontWeight: 700,
                          fontSize: '0.725rem',
                        }}
                      >
                        ✓
                      </td>
                    );
                  }

                  return (
                    <td key={day} style={{
                      border: '1px solid #334155',
                      background: 'rgba(16, 185, 129, 0.04)',
                      color: '#64748b',
                    }}>
                      -
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Booking Detail Popup Modal */}
      {activeBookingDetail && (
        <div className="modal-overlay" onClick={() => setActiveBookingDetail(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
                รายละเอียดงานเกี่ยวข้าว
              </h3>
              <button onClick={() => setActiveBookingDetail(null)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '12px', border: '1px solid #334155', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>รหัสการจอง:</span>
                <strong style={{ color: '#fbbf24' }}>{activeBookingDetail.bookingCode}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>เกษตรกร:</span>
                <strong style={{ color: '#f8fafc' }}>{activeBookingDetail.farmerName} ({activeBookingDetail.farmerPhone})</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>พื้นที่นา:</span>
                <strong style={{ color: '#34d399' }}>{activeBookingDetail.areaRai} ไร่ ({activeBookingDetail.riceVariety})</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>ช่วงวันที่เกี่ยว:</span>
                <strong style={{ color: '#38bdf8' }}>{activeBookingDetail.startDate} ถึง {activeBookingDetail.endDate}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>ยอดรวม:</span>
                <strong style={{ color: '#f8fafc' }}>฿{activeBookingDetail.totalPrice.toLocaleString()}</strong>
              </div>
            </div>

            <button onClick={() => setActiveBookingDetail(null)} className="btn btn-primary" style={{ width: '100%' }}>
              ปิด
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
