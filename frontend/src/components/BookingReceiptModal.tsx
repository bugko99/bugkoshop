import type { FC } from 'react';
import type { Booking, Harvester } from '../types';
import { CheckCircle, Printer, QrCode, Tractor } from 'lucide-react';

interface BookingReceiptModalProps {
  booking: Booking | null;
  harvester: Harvester | null;
  onClose: () => void;
}

export const BookingReceiptModal: FC<BookingReceiptModalProps> = ({
  booking,
  harvester,
  onClose,
}) => {
  if (!booking || !harvester) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        {/* Success Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.2)',
            color: '#34d399',
            marginBottom: '0.75rem',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)',
          }}>
            <CheckCircle size={36} />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
            บันทึกการจองคิวเกี่ยวข้าวสำเร็จ!
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            รหัสการจอง: <strong style={{ color: '#fbbf24', fontSize: '1rem' }}>{booking.bookingCode}</strong>
          </p>
        </div>

        {/* Printable Slip Container */}
        <div style={{
          background: '#0f172a',
          border: '1px solid #334155',
          borderRadius: '16px',
          padding: '1.25rem',
          marginBottom: '1.25rem',
        }}>
          {/* Slip Brand */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Tractor size={22} color="#10b981" />
              <span style={{ fontWeight: 700, color: '#f8fafc', fontSize: '1rem' }}>ใบยืนยันการจองคิวเกี่ยวข้าว</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>วันที่ออกใบ: {booking.createdAt}</span>
          </div>

          {/* Details Table */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.775rem' }}>ชื่อเกษตรกรผู้จอง</span>
              <strong style={{ color: '#f8fafc' }}>{booking.farmerName}</strong>
            </div>

            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.775rem' }}>เบอร์โทรศัพท์</span>
              <strong style={{ color: '#34d399' }}>{booking.farmerPhone}</strong>
            </div>

            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.775rem' }}>รถเกี่ยวข้าวที่เลือก</span>
              <strong style={{ color: '#f59e0b' }}>{harvester.code} - {harvester.name}</strong>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>
                ({harvester.type === 'bagger' ? 'รถเกี่ยวแบบกระสอบ' : 'รถเกี่ยวแบบอุ้ม'})
              </span>
            </div>

            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.775rem' }}>พื้นที่แปลงนา</span>
              <strong style={{ color: '#f8fafc' }}>{booking.areaRai} ไร่ ({booking.riceVariety})</strong>
            </div>

            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.775rem' }}>ช่วงวันที่เกี่ยวข้าว</span>
              <strong style={{ color: '#38bdf8' }}>{booking.startDate} ถึง {booking.endDate}</strong>
            </div>

            <div>
              <span style={{ color: '#64748b', display: 'block', fontSize: '0.775rem' }}>สถานที่ตั้งแปลงนา</span>
              <strong style={{ color: '#f8fafc' }}>ต.{booking.locationSubdistrict} อ.{booking.locationDistrict} จ.{booking.locationProvince}</strong>
            </div>
          </div>

          {/* Pricing Box */}
          <div style={{
            background: 'rgba(30, 41, 59, 0.8)',
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            border: '1px solid #334155',
            fontSize: '0.875rem',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <span style={{ color: '#cbd5e1' }}>ราคารวมคำนวณทั้งหมด:</span>
              <strong style={{ color: '#f8fafc' }}>฿{booking.totalPrice.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fbbf24', fontWeight: 600 }}>
              <span>มัดจำที่ต้องชำระ (20%):</span>
              <span>฿{booking.depositAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* PromptPay QR Code simulation */}
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem',
            background: '#ffffff',
            borderRadius: '12px',
            textAlign: 'center',
            color: '#0f172a',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem', color: '#1e3a8a' }}>
              <QrCode size={20} />
              <span>สแกนชำระมัดจำผ่าน PromptPay QR (จำลอง)</span>
            </div>

            {/* Simulated QR Pattern */}
            <div style={{
              width: '130px',
              height: '130px',
              margin: '0 auto 0.5rem auto',
              background: '#000000',
              padding: '8px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PROMPTPAY-DEPOSIT-${booking.bookingCode}-${booking.depositAmount}`}
                alt="PromptPay QR Code"
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>
              ยอดมัดจำ: <span style={{ color: '#059669', fontSize: '0.95rem' }}>฿{booking.depositAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={() => window.print()}
            className="btn btn-outline"
            style={{ flex: 1 }}
          >
            <Printer size={16} />
            <span>พิมพ์ใบเสร็จ / บันทึกภาพ</span>
          </button>
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ flex: 1 }}
          >
            <span>เสร็จสิ้น / กลับหน้าหลัก</span>
          </button>
        </div>
      </div>
    </div>
  );
};
