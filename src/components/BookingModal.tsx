import { useState, type FC, type FormEvent } from 'react';
import type { Harvester, Booking } from '../types';
import { X, Calendar, User, Sprout, Calculator, AlertCircle, ArrowRight } from 'lucide-react';

interface BookingModalProps {
  harvester: Harvester | null;
  existingBookings: Booking[];
  onClose: () => void;
  onSubmitBooking: (bookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'status'>) => void;
}

export const BookingModal: FC<BookingModalProps> = ({
  harvester,
  existingBookings,
  onClose,
  onSubmitBooking,
}) => {
  if (!harvester) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [farmerName, setFarmerName] = useState('');
  const [farmerPhone, setFarmerPhone] = useState('');
  const [locationSubdistrict, setLocationSubdistrict] = useState('');
  const [locationDistrict, setLocationDistrict] = useState('');
  const [locationProvince, setLocationProvince] = useState(harvester.location.split(' ').pop() || 'สุพรรณบุรี');
  const [areaRai, setAreaRai] = useState<number>(10);
  const [riceVariety, setRiceVariety] = useState('ข้าวหอมมะลิ 105');
  const [fieldCondition, setFieldCondition] = useState<'dry' | 'wet_mud' | 'fallen_rice'>('dry');
  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(tomorrowStr);
  const [notes, setNotes] = useState('');

  const [errorMsg, setErrorMsg] = useState('');

  // Cost calculations
  const pricePerRai = harvester.pricePerRai;
  const totalPrice = (areaRai || 0) * pricePerRai;
  const depositAmount = Math.round(totalPrice * 0.2); // 20% deposit
  const remainingAmount = totalPrice - depositAmount;

  // Check date overlap for this harvester
  const checkDateConflict = (): boolean => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
      setErrorMsg('วันเสร็จสิ้นต้องไม่มาก่อนวันเริ่มเกี่ยวข้าว');
      return true;
    }

    const conflicts = existingBookings.filter(b => {
      if (b.harvesterId !== harvester.id) return false;
      if (b.status === 'cancelled') return false;

      const bStart = new Date(b.startDate);
      const bEnd = new Date(b.endDate);

      return (start <= bEnd && end >= bStart);
    });

    if (conflicts.length > 0) {
      setErrorMsg(`รถเกี่ยวคันนี้ติดคิวงานในช่วงวันที่เลือกแล้ว (${conflicts[0].startDate} ถึง ${conflicts[0].endDate}) กรุณาเลือกช่วงเวลาอื่น`);
      return true;
    }

    setErrorMsg('');
    return false;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!farmerName.trim() || !farmerPhone.trim() || !locationSubdistrict.trim() || !locationDistrict.trim()) {
      setErrorMsg('กรุณากรอกข้อมูลชื่อ เบอร์โทรศัพท์ และที่ตั้งแปลงนาให้ครบถ้วน');
      return;
    }

    if (areaRai <= 0) {
      setErrorMsg('กรุณาระบุจำนวนไร่ให้มากกว่า 0');
      return;
    }

    if (checkDateConflict()) {
      return;
    }

    onSubmitBooking({
      harvesterId: harvester.id,
      farmerName,
      farmerPhone,
      locationSubdistrict,
      locationDistrict,
      locationProvince,
      areaRai,
      riceVariety,
      fieldCondition,
      startDate,
      endDate,
      totalPrice,
      depositAmount,
      notes,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #334155', paddingBottom: '0.75rem' }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
              แบบฟอร์มจองรถเกี่ยวข้าว
            </h2>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', margin: 0 }}>
              {harvester.code} - {harvester.name} (อัตรา ฿{harvester.pricePerRai}/ไร่)
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
          >
            <X size={22} />
          </button>
        </div>

        {errorMsg && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#f87171',
            padding: '0.75rem 1rem',
            borderRadius: '10px',
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1.25rem',
          }}>
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Section 1: Dates & Area */}
          <div style={{
            background: '#0f172a',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid #334155',
            marginBottom: '1.25rem',
          }}>
            <h3 style={{ fontSize: '0.95rem', color: '#10b981', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={17} />
              1. เลือกช่วงวันที่จอง & จำนวนพื้นที่นา
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
              <div className="form-group">
                <label className="form-label">วันเริ่มเกี่ยวข้าว *</label>
                <input
                  type="date"
                  className="form-input"
                  min={todayStr}
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    if (new Date(e.target.value) > new Date(endDate)) {
                      setEndDate(e.target.value);
                    }
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">วันคาดว่าแล้วเสร็จ *</label>
                <input
                  type="date"
                  className="form-input"
                  min={startDate}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">ขนาดแปลงนา (จำนวนไร่) *</label>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  max={500}
                  value={areaRai || ''}
                  onChange={(e) => setAreaRai(Number(e.target.value))}
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Farmer & Field Location */}
          <div style={{
            background: '#0f172a',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid #334155',
            marginBottom: '1.25rem',
          }}>
            <h3 style={{ fontSize: '0.95rem', color: '#38bdf8', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={17} />
              2. ข้อมูลเกษตรกร & ที่ตั้งแปลงนา
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div className="form-group">
                <label className="form-label">ชื่อ-นามสกุล เกษตรกร *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="เช่น นายสมศักดิ์ รวงทอง"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">เบอร์โทรศัพท์ติดต่อ *</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="เช่น 081-234-5678"
                  value={farmerPhone}
                  onChange={(e) => setFarmerPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
              <div className="form-group">
                <label className="form-label">ตำบล *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="เช่น ดอนเจดีย์"
                  value={locationSubdistrict}
                  onChange={(e) => setLocationSubdistrict(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">อำเภอ *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="เช่น เมือง"
                  value={locationDistrict}
                  onChange={(e) => setLocationDistrict(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">จังหวัด *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="เช่น สุพรรณบุรี"
                  value={locationProvince}
                  onChange={(e) => setLocationProvince(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 3: Rice & Field Details */}
          <div style={{
            background: '#0f172a',
            padding: '1rem',
            borderRadius: '12px',
            border: '1px solid #334155',
            marginBottom: '1.25rem',
          }}>
            <h3 style={{ fontSize: '0.95rem', color: '#fbbf24', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sprout size={17} />
              3. รายละเอียดข้าว & สภาพแปลงนา
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div className="form-group">
                <label className="form-label">สายพันธุ์ข้าว</label>
                <select
                  className="form-select"
                  value={riceVariety}
                  onChange={(e) => setRiceVariety(e.target.value)}
                >
                  <option value="ข้าวหอมมะลิ 105">ข้าวหอมมะลิ 105</option>
                  <option value="ข้าว กข 43">ข้าว กข 43</option>
                  <option value="ข้าวปทุมธานี 1">ข้าวปทุมธานี 1</option>
                  <option value="ข้าวเสาไห้">ข้าวเสาไห้ / ข้าวขาว</option>
                  <option value="ข้าวเหนียว กข 6">ข้าวเหนียว กข 6</option>
                  <option value="ข้าวไรซ์เบอร์รี่">ข้าวไรซ์เบอร์รี่</option>
                  <option value="อื่นๆ">สายพันธุ์อื่นๆ</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">สภาพพื้นที่แปลงนา</label>
                <select
                  className="form-select"
                  value={fieldCondition}
                  onChange={(e) => setFieldCondition(e.target.value as any)}
                >
                  <option value="dry">นาแห้ง (เกี่ยวราบรื่นปกติ)</option>
                  <option value="wet_mud">นาหล่ม / ดินโคลน (ต้องการตีนตะขาบกว้าง)</option>
                  <option value="fallen_rice">ข้าวล้ม (ต้องการหัวเกี่ยวล้ม)</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">หมายเหตุเพิ่มเติมถึงคนขับรถ</label>
              <textarea
                className="form-textarea"
                rows={2}
                placeholder="เช่น ทางเข้าแปลงนาแคบ, ขอคิวเช้าตรู่ 7:30 น."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          {/* Price Calculation Summary */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(245, 158, 11, 0.15))',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            padding: '1.1rem',
            borderRadius: '14px',
            marginBottom: '1.25rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calculator size={18} color="#10b981" />
                สรุปคำนวณค่าบริการ ({areaRai} ไร่ × ฿{pricePerRai}/ไร่)
              </span>
              <strong style={{ fontSize: '1.35rem', color: '#34d399' }}>
                ฿{totalPrice.toLocaleString()}
              </strong>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
              color: '#94a3b8',
              borderTop: '1px dashed rgba(255,255,255,0.15)',
              paddingTop: '0.5rem',
            }}>
              <span>มัดจำวันจอง (20%): <strong style={{ color: '#fbbf24' }}>฿{depositAmount.toLocaleString()}</strong></span>
              <span>ชำระหน้าแปลงหลังเกี่ยวเสร็จ (80%): <strong style={{ color: '#f8fafc' }}>฿{remainingAmount.toLocaleString()}</strong></span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1 }}>
              ยกเลิก
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
              <span>ยืนยันการจองคิวเกี่ยวข้าว</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
