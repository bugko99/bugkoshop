import type { FC } from 'react';
import type { Harvester } from '../types';
import { X, Check, User, Phone } from 'lucide-react';

interface HarvesterDetailModalProps {
  harvester: Harvester | null;
  onClose: () => void;
  onBook: (harvester: Harvester) => void;
}

export const HarvesterDetailModal: FC<HarvesterDetailModalProps> = ({
  harvester,
  onClose,
  onBook,
}) => {
  if (!harvester) return null;

  const isBookable = harvester.status === 'available';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <span style={{
              background: '#0f172a',
              color: '#f59e0b',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.2rem 0.5rem',
              borderRadius: '6px',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              marginRight: '0.5rem',
            }}>
              {harvester.code}
            </span>
            <span className={harvester.type === 'bagger' ? 'type-badge type-badge-bagger' : 'type-badge type-badge-hopper'}>
              {harvester.type === 'bagger' ? 'รถเกี่ยวแบบกระสอบ' : 'รถเกี่ยวแบบอุ้ม'}
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '0.25rem',
              borderRadius: '6px',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Title & Image */}
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1rem' }}>
          {harvester.name}
        </h2>

        <div style={{ borderRadius: '14px', overflow: 'hidden', height: '240px', marginBottom: '1.25rem', border: '1px solid #334155' }}>
          <img src={harvester.imageUrl} alt={harvester.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Specs Table */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '0.75rem',
          background: '#0f172a',
          padding: '1rem',
          borderRadius: '12px',
          border: '1px solid #334155',
          marginBottom: '1.25rem',
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>อัตราค่าบริการ</span>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#34d399' }}>
              ฿{harvester.pricePerRai} <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>/ ไร่</span>
            </div>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>ความสามารถเกี่ยว</span>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f8fafc' }}>
              {harvester.dailyCapacityRai} ไร่/วัน
            </div>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>เครื่องยนต์</span>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f8fafc' }}>
              {harvester.horsePower} แรงม้า (HP)
            </div>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>ระบบเก็บเกี่ยว</span>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: harvester.type === 'bagger' ? '#38bdf8' : '#c084fc' }}>
              {harvester.tankCapacity}
            </div>
          </div>
        </div>

        {/* Description & Features */}
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.95rem', color: '#94a3b8', marginBottom: '0.4rem' }}>รายละเอียดสมรรถนะ</h4>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '0.75rem' }}>
            {harvester.description}
          </p>

          <h4 style={{ fontSize: '0.95rem', color: '#94a3b8', marginBottom: '0.5rem' }}>จุดเด่นและอุปกรณ์ประจำรถ</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {harvester.features.map((ft, idx) => (
              <span key={idx} style={{
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#34d399',
                fontSize: '0.8rem',
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}>
                <Check size={14} />
                {ft}
              </span>
            ))}
          </div>
        </div>

        {/* Operator Information */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(30, 41, 59, 0.6)',
          padding: '0.85rem 1rem',
          borderRadius: '10px',
          border: '1px solid #334155',
          marginBottom: '1.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={18} color="#f59e0b" />
            <div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>พนักงานขับรถประจำคัน</div>
              <strong style={{ fontSize: '0.925rem', color: '#f8fafc' }}>{harvester.operatorName}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Phone size={16} color="#34d399" />
            <a href={`tel:${harvester.operatorPhone}`} style={{ color: '#34d399', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>
              {harvester.operatorPhone}
            </a>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={onClose} className="btn btn-outline" style={{ flex: 1 }}>
            ปิดหน้าต่าง
          </button>
          <button
            onClick={() => {
              onClose();
              onBook(harvester);
            }}
            disabled={!isBookable}
            className={`btn ${isBookable ? 'btn-primary' : 'btn-outline'}`}
            style={{ flex: 2, opacity: isBookable ? 1 : 0.5 }}
          >
            <span>{isBookable ? 'ดำเนินการจองคิวเกี่ยวข้าว' : 'รถเกี่ยวไม่พร้อมรับงานในขณะนี้'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
