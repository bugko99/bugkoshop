import { useState, type FC } from 'react';
import type { Booking, BookingStatus, Harvester } from '../types';
import { Search, Filter, Phone, FileText } from 'lucide-react';

interface AdminBookingManagerProps {
  bookings: Booking[];
  harvesters: Harvester[];
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
}

export const AdminBookingManager: FC<AdminBookingManagerProps> = ({
  bookings,
  harvesters,
  onUpdateBookingStatus,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getHarvester = (id: string) => harvesters.find(h => h.id === id);

  const filteredBookings = bookings.filter(b => {
    const matchesSearch =
      b.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.farmerPhone.includes(searchTerm) ||
      b.bookingCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.locationProvince.includes(searchTerm);

    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'pending':
        return <span style={{ color: '#fbbf24', background: 'rgba(251, 191, 36, 0.15)', border: '1px solid rgba(251, 191, 36, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>🟡 รอยืนยัน</span>;
      case 'confirmed':
        return <span style={{ color: '#38bdf8', background: 'rgba(56, 189, 248, 0.15)', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>🔵 ยืนยันแล้ว</span>;
      case 'in_progress':
        return <span style={{ color: '#34d399', background: 'rgba(52, 211, 153, 0.15)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>🟢 กำลังเกี่ยวข้าว</span>;
      case 'completed':
        return <span style={{ color: '#a7f3d0', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>✅ เกี่ยวเสร็จสมบูรณ์</span>;
      case 'cancelled':
        return <span style={{ color: '#f87171', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>❌ ยกเลิกการจอง</span>;
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '20px' }}>
      {/* Header & Controls */}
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
            <FileText size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
              รายการจองคิวเกี่ยวข้าวทั้งหมด ({bookings.length} รายการ)
            </h2>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', margin: 0 }}>
              ตรวจสอบและอัปเดตสถานะคิวงานของเกษตรกร
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.2rem', fontSize: '0.85rem', width: '220px' }}
              placeholder="ค้นหาชื่อ, เบอร์, รหัสจอง..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Filter size={16} color="#94a3b8" />
            <select
              className="form-select"
              style={{ fontSize: '0.85rem', padding: '0.45rem 0.75rem' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">สถานะทั้งหมด</option>
              <option value="pending">🟡 รอยืนยัน</option>
              <option value="confirmed">🔵 ยืนยันแล้ว</option>
              <option value="in_progress">🟢 กำลังเกี่ยวข้าว</option>
              <option value="completed">✅ เสร็จสมบูรณ์</option>
              <option value="cancelled">❌ ยกเลิก</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#0f172a', borderBottom: '1px solid #334155', color: '#94a3b8', textAlign: 'left' }}>
              <th style={{ padding: '0.75rem 1rem' }}>รหัสจอง / วันที่</th>
              <th style={{ padding: '0.75rem 1rem' }}>ชื่อเกษตรกร / โทร</th>
              <th style={{ padding: '0.75rem 1rem' }}>แปลงนา & ข้อมูลข้าว</th>
              <th style={{ padding: '0.75rem 1rem' }}>รถเกี่ยวข้าวที่เลือก</th>
              <th style={{ padding: '0.75rem 1rem' }}>ยอดรวม (มัดจำ 20%)</th>
              <th style={{ padding: '0.75rem 1rem' }}>สถานะการจอง</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>ปรับเปลี่ยนสถานะ</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                  ไม่พบรายการจองตามเงื่อนไขที่ระบุ
                </td>
              </tr>
            ) : (
              filteredBookings.map(b => {
                const h = getHarvester(b.harvesterId);
                return (
                  <tr key={b.id} style={{ borderBottom: '1px solid #334155' }}>
                    {/* Booking Code */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <strong style={{ color: '#fbbf24', display: 'block' }}>{b.bookingCode}</strong>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                        เกี่ยว: {b.startDate} ถึง {b.endDate}
                      </span>
                    </td>

                    {/* Farmer */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <strong style={{ color: '#f8fafc' }}>{b.farmerName}</strong>
                      <div style={{ fontSize: '0.775rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Phone size={12} />
                        {b.farmerPhone}
                      </div>
                    </td>

                    {/* Farm info */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ color: '#f8fafc', fontWeight: 600 }}>{b.areaRai} ไร่ ({b.riceVariety})</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                        ต.{b.locationSubdistrict} อ.{b.locationDistrict} จ.{b.locationProvince}
                      </div>
                    </td>

                    {/* Harvester */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      {h ? (
                        <div>
                          <strong style={{ color: '#38bdf8' }}>{h.code}</strong>
                          <span style={{ fontSize: '0.8rem', color: '#cbd5e1', display: 'block' }}>{h.name}</span>
                        </div>
                      ) : (
                        <span style={{ color: '#64748b' }}>-</span>
                      )}
                    </td>

                    {/* Price */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <strong style={{ color: '#f8fafc' }}>฿{b.totalPrice.toLocaleString()}</strong>
                      <div style={{ fontSize: '0.75rem', color: '#fbbf24' }}>
                        มัดจำ: ฿{b.depositAmount.toLocaleString()}
                      </div>
                    </td>

                    {/* Status */}
                    <td style={{ padding: '0.85rem 1rem' }}>
                      {getStatusBadge(b.status)}
                    </td>

                    {/* Status Actions */}
                    <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                      <select
                        className="form-select"
                        style={{ fontSize: '0.775rem', padding: '0.3rem 0.5rem', background: '#0f172a' }}
                        value={b.status}
                        onChange={(e) => onUpdateBookingStatus(b.id, e.target.value as BookingStatus)}
                      >
                        <option value="pending">🟡 รอยืนยัน</option>
                        <option value="confirmed">🔵 ยืนยันคิวแล้ว</option>
                        <option value="in_progress">🟢 กำลังเกี่ยวข้าว</option>
                        <option value="completed">✅ เกี่ยวเสร็จสมบูรณ์</option>
                        <option value="cancelled">❌ ยกเลิกการจอง</option>
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
