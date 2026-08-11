import type { FC } from 'react';
import type { Harvester } from '../types';
import { MapPin, PackageCheck, Truck, ArrowRight, Eye } from 'lucide-react';

interface HarvesterCardProps {
  harvester: Harvester;
  onBook: (harvester: Harvester) => void;
  onViewDetails: (harvester: Harvester) => void;
}

export const HarvesterCard: FC<HarvesterCardProps> = ({
  harvester,
  onBook,
  onViewDetails,
}) => {
  const getStatusBadge = () => {
    switch (harvester.status) {
      case 'available':
        return (
          <span className="status-badge status-badge-available">
            <span className="status-dot"></span>
            ว่าง พร้อมรับงาน
          </span>
        );
      case 'booked':
        return (
          <span className="status-badge status-badge-booked">
            <span className="status-dot"></span>
            ไม่ว่าง (ติดคิวงาน)
          </span>
        );
      case 'maintenance':
        return (
          <span className="status-badge status-badge-maintenance">
            <span className="status-dot"></span>
            ซ่อมแซม / งดรับงาน
          </span>
        );
    }
  };

  const isBookable = harvester.status === 'available';

  return (
    <div className="glass-card" style={{
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Image Header with Badge Overlay */}
      <div style={{ position: 'relative', height: '190px', width: '100%', overflow: 'hidden' }}>
        <img
          src={harvester.imageUrl}
          alt={harvester.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, transparent 60%)',
        }} />

        {/* Top Badges */}
        <div style={{
          position: 'absolute',
          top: '0.75rem',
          left: '0.75rem',
          right: '0.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          {/* Type Badge */}
          {harvester.type === 'bagger' ? (
            <span className="type-badge type-badge-bagger">
              <PackageCheck size={14} />
              รถเกี่ยวแบบกระสอบ
            </span>
          ) : (
            <span className="type-badge type-badge-hopper">
              <Truck size={14} />
              รถเกี่ยวแบบอุ้ม
            </span>
          )}

          {/* Status Badge */}
          {getStatusBadge()}
        </div>

        {/* Vehicle Code & Price Tag */}
        <div style={{
          position: 'absolute',
          bottom: '0.75rem',
          left: '0.75rem',
          right: '0.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}>
          <div>
            <span style={{
              background: '#0f172a',
              color: '#f59e0b',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.2rem 0.5rem',
              borderRadius: '6px',
              border: '1px solid rgba(245, 158, 11, 0.4)',
            }}>
              {harvester.code}
            </span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>อัตราค่าเกี่ยว</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#34d399', lineHeight: 1 }}>
              ฿{harvester.pricePerRai}
              <span style={{ fontSize: '0.8rem', fontWeight: 400, color: '#94a3b8' }}> / ไร่</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.4rem' }}>
            {harvester.name}
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#94a3b8', fontSize: '0.825rem', marginBottom: '0.85rem' }}>
            <MapPin size={14} color="#10b981" />
            <span>ประจำการ: {harvester.location}</span>
          </div>

          {/* Specs grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.6rem',
            background: '#0f172a',
            padding: '0.75rem',
            borderRadius: '10px',
            border: '1px solid #334155',
            fontSize: '0.8rem',
            marginBottom: '1rem',
          }}>
            <div>
              <span style={{ color: '#64748b', display: 'block' }}>สมรรถนะเกี่ยว</span>
              <strong style={{ color: '#f8fafc' }}>{harvester.dailyCapacityRai} ไร่/วัน</strong>
            </div>
            <div>
              <span style={{ color: '#64748b', display: 'block' }}>กำลังเครื่องยนต์</span>
              <strong style={{ color: '#f8fafc' }}>{harvester.horsePower} แรงม้า</strong>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <span style={{ color: '#64748b', display: 'block' }}>ระบบบรรจุข้าว</span>
              <strong style={{ color: harvester.type === 'bagger' ? '#38bdf8' : '#c084fc' }}>
                {harvester.tankCapacity}
              </strong>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button
            onClick={() => onViewDetails(harvester)}
            className="btn btn-outline"
            style={{ flex: 1, padding: '0.6rem', fontSize: '0.85rem' }}
          >
            <Eye size={15} />
            <span>รายละเอียด</span>
          </button>

          <button
            onClick={() => onBook(harvester)}
            disabled={!isBookable}
            className={`btn ${isBookable ? 'btn-primary' : 'btn-outline'}`}
            style={{
              flex: 1.5,
              padding: '0.6rem',
              fontSize: '0.85rem',
              opacity: isBookable ? 1 : 0.5,
              cursor: isBookable ? 'pointer' : 'not-allowed',
            }}
          >
            <span>{isBookable ? 'จองคิวเกี่ยวข้าว' : harvester.status === 'booked' ? 'ติดคิวงาน' : 'งดรับงาน'}</span>
            {isBookable && <ArrowRight size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
};
