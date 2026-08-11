import { useState, type FC, type FormEvent } from 'react';
import type { Harvester, HarvesterStatus, HarvesterType } from '../types';
import { Plus, Edit3, Trash2, PackageCheck, Truck, ShieldCheck, X } from 'lucide-react';

interface AdminFleetManagerProps {
  harvesters: Harvester[];
  onUpdateStatus: (id: string, status: HarvesterStatus) => void;
  onSaveHarvester: (harvester: Harvester) => void;
  onDeleteHarvester: (id: string) => void;
}

export const AdminFleetManager: FC<AdminFleetManagerProps> = ({
  harvesters,
  onUpdateStatus,
  onSaveHarvester,
  onDeleteHarvester,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingHarvester, setEditingHarvester] = useState<Harvester | null>(null);

  // Form states
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<HarvesterType>('hopper');
  const [status, setStatus] = useState<HarvesterStatus>('available');
  const [pricePerRai, setPricePerRai] = useState<number>(550);
  const [dailyCapacityRai, setDailyCapacityRai] = useState<number>(35);
  const [horsePower, setHorsePower] = useState<number>(70);
  const [tankCapacity, setTankCapacity] = useState('ถังอุ้ม 1.4 ตัน');
  const [location, setLocation] = useState('อ.เมือง จ.สุพรรณบุรี');
  const [operatorName, setOperatorName] = useState('');
  const [operatorPhone, setOperatorPhone] = useState('');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = useState('');

  const openAddModal = () => {
    const nextNum = harvesters.length + 1;
    setCode(`RH-0${nextNum}`);
    setName('');
    setType('hopper');
    setStatus('available');
    setPricePerRai(550);
    setDailyCapacityRai(35);
    setHorsePower(75);
    setTankCapacity('ถังอุ้ม 1.8 ตัน');
    setLocation('อ.เมือง จ.สุพรรณบุรี');
    setOperatorName('');
    setOperatorPhone('');
    setImageUrl('https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80');
    setDescription('รถเกี่ยวข้าวคุณภาพสูง สภาพพร้อมลุยแปลงนา');
    setEditingHarvester(null);
    setIsAddModalOpen(true);
  };

  const openEditModal = (h: Harvester) => {
    setEditingHarvester(h);
    setCode(h.code);
    setName(h.name);
    setType(h.type);
    setStatus(h.status);
    setPricePerRai(h.pricePerRai);
    setDailyCapacityRai(h.dailyCapacityRai);
    setHorsePower(h.horsePower);
    setTankCapacity(h.tankCapacity);
    setLocation(h.location);
    setOperatorName(h.operatorName);
    setOperatorPhone(h.operatorPhone);
    setImageUrl(h.imageUrl);
    setDescription(h.description);
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !operatorName) return;

    const newHarvester: Harvester = {
      id: editingHarvester ? editingHarvester.id : `hvr-${Date.now()}`,
      code,
      name,
      type,
      status,
      pricePerRai,
      dailyCapacityRai,
      horsePower,
      tankCapacity,
      location,
      operatorName,
      operatorPhone,
      imageUrl,
      description,
      features: editingHarvester ? editingHarvester.features : ['ระบบนวดข้าวมตราฐาน', 'ตีนตะขาบลุยนา', 'พร้อมใช้งาน'],
    };

    onSaveHarvester(newHarvester);
    setIsAddModalOpen(false);
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '20px', marginBottom: '2rem' }}>
      {/* Header & Add Button */}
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
            background: 'rgba(245, 158, 11, 0.15)',
            color: '#fbbf24',
            padding: '0.6rem',
            borderRadius: '10px',
          }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
              ระบบจัดการกองรถเกี่ยวข้าว (Fleet Manager)
            </h2>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', margin: 0 }}>
              สลับสถานะรถ (ว่าง / ไม่ว่าง / ซ่อมแซม) และเพิ่มข้อมูลรถเกี่ยวคันใหม่
            </p>
          </div>
        </div>

        <button onClick={openAddModal} className="btn btn-gold" style={{ fontSize: '0.875rem' }}>
          <Plus size={18} />
          <span>เพิ่มรถเกี่ยวคันใหม่</span>
        </button>
      </div>

      {/* Fleet Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ background: '#0f172a', borderBottom: '1px solid #334155', color: '#94a3b8', textAlign: 'left' }}>
              <th style={{ padding: '0.75rem 1rem' }}>รหัส / รุ่นรถเกี่ยว</th>
              <th style={{ padding: '0.75rem 1rem' }}>ประเภท</th>
              <th style={{ padding: '0.75rem 1rem' }}>ค่าเกี่ยว (บาท/ไร่)</th>
              <th style={{ padding: '0.75rem 1rem' }}>คนขับประจำรถ</th>
              <th style={{ padding: '0.75rem 1rem' }}>สลับสถานะ (ว่าง/ไม่ว่าง/ซ่อม)</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {harvesters.map(h => (
              <tr key={h.id} style={{ borderBottom: '1px solid #334155', transition: 'background 0.2s' }}>
                {/* Code & Name */}
                <td style={{ padding: '0.85rem 1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={h.imageUrl}
                      alt={h.name}
                      style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                    />
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f59e0b', background: '#0f172a', padding: '0.1rem 0.4rem', borderRadius: '4px', marginRight: '0.4rem' }}>
                        {h.code}
                      </span>
                      <strong style={{ color: '#f8fafc', fontSize: '0.925rem' }}>{h.name}</strong>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                        {h.location} • {h.dailyCapacityRai} ไร่/วัน
                      </div>
                    </div>
                  </div>
                </td>

                {/* Type */}
                <td style={{ padding: '0.85rem 1rem' }}>
                  {h.type === 'bagger' ? (
                    <span className="type-badge type-badge-bagger">
                      <PackageCheck size={13} />
                      รถกระสอบ
                    </span>
                  ) : (
                    <span className="type-badge type-badge-hopper">
                      <Truck size={13} />
                      รถอุ้ม
                    </span>
                  )}
                </td>

                {/* Price */}
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: '#34d399' }}>
                  ฿{h.pricePerRai}
                </td>

                {/* Operator */}
                <td style={{ padding: '0.85rem 1rem' }}>
                  <div style={{ fontSize: '0.85rem', color: '#f8fafc' }}>{h.operatorName}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{h.operatorPhone}</div>
                </td>

                {/* Direct Status Switcher */}
                <td style={{ padding: '0.85rem 1rem' }}>
                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    <button
                      onClick={() => onUpdateStatus(h.id, 'available')}
                      title="ตั้งเป็น สถานะว่าง"
                      style={{
                        background: h.status === 'available' ? '#10b981' : 'rgba(16, 185, 129, 0.1)',
                        color: h.status === 'available' ? '#ffffff' : '#34d399',
                        border: '1px solid rgba(16, 185, 129, 0.4)',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      🟢 ว่าง
                    </button>

                    <button
                      onClick={() => onUpdateStatus(h.id, 'booked')}
                      title="ตั้งเป็น ติดงานเกี่ยว"
                      style={{
                        background: h.status === 'booked' ? '#f59e0b' : 'rgba(245, 158, 11, 0.1)',
                        color: h.status === 'booked' ? '#ffffff' : '#fbbf24',
                        border: '1px solid rgba(245, 158, 11, 0.4)',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      🟡 ติดงาน
                    </button>

                    <button
                      onClick={() => onUpdateStatus(h.id, 'maintenance')}
                      title="ตั้งเป็น ซ่อมแซม"
                      style={{
                        background: h.status === 'maintenance' ? '#ef4444' : 'rgba(239, 68, 68, 0.1)',
                        color: h.status === 'maintenance' ? '#ffffff' : '#f87171',
                        border: '1px solid rgba(239, 68, 68, 0.4)',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      🔴 ซ่อมแซม
                    </button>
                  </div>
                </td>

                {/* Actions */}
                <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => openEditModal(h)}
                      className="btn btn-outline"
                      style={{ padding: '0.35rem 0.55rem', fontSize: '0.8rem' }}
                      title="แก้ไขข้อมูล"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบรถเกี่ยว ${h.code} ${h.name}?`)) {
                          onDeleteHarvester(h.id);
                        }
                      }}
                      className="btn btn-danger"
                      style={{ padding: '0.35rem 0.55rem', fontSize: '0.8rem' }}
                      title="ลบรถเกี่ยว"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Harvester Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #334155', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
                {editingHarvester ? 'แก้ไขข้อมูลรถเกี่ยวข้าว' : 'เพิ่มรถเกี่ยวข้าวคันใหม่'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">รหัสคันรถ (ID)</label>
                  <input type="text" className="form-input" value={code} onChange={e => setCode(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">ชื่อรุ่น / ยี่ห้อรถเกี่ยว *</label>
                  <input type="text" className="form-input" placeholder="เช่น Kubota DC-70G" value={name} onChange={e => setName(e.target.value)} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">ประเภทรถเกี่ยว *</label>
                  <select className="form-select" value={type} onChange={e => setType(e.target.value as any)}>
                    <option value="hopper">รถเกี่ยวแบบอุ้ม (Hopper)</option>
                    <option value="bagger">รถเกี่ยวแบบกระสอบ (Bagger)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">สถานะเริ่มต้น</label>
                  <select className="form-select" value={status} onChange={e => setStatus(e.target.value as any)}>
                    <option value="available">🟢 ว่าง (Available)</option>
                    <option value="booked">🟡 ไม่ว่าง (Booked)</option>
                    <option value="maintenance">🔴 ซ่อมแซม (Maintenance)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">ค่าเกี่ยว (บาท/ไร่) *</label>
                  <input type="number" className="form-input" value={pricePerRai} onChange={e => setPricePerRai(Number(e.target.value))} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">ความสามารถ (ไร่/วัน)</label>
                  <input type="number" className="form-input" value={dailyCapacityRai} onChange={e => setDailyCapacityRai(Number(e.target.value))} />
                </div>
                <div className="form-group">
                  <label className="form-label">แรงม้า (HP)</label>
                  <input type="number" className="form-input" value={horsePower} onChange={e => setHorsePower(Number(e.target.value))} />
                </div>
                <div className="form-group">
                  <label className="form-label">ความจุถัง/กระสอบ</label>
                  <input type="text" className="form-input" value={tankCapacity} onChange={e => setTankCapacity(e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">ชื่อคนขับประจำรถ *</label>
                  <input type="text" className="form-input" value={operatorName} onChange={e => setOperatorName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">เบอร์โทรคนขับ *</label>
                  <input type="text" className="form-input" value={operatorPhone} onChange={e => setOperatorPhone(e.target.value)} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">พิกัดประจำการ (อำเภอ/จังหวัด)</label>
                <input type="text" className="form-input" value={location} onChange={e => setLocation(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">URL รูปภาพรถเกี่ยว</label>
                <input type="text" className="form-input" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
              </div>

              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">คำอธิบายรายละเอียด</label>
                <textarea className="form-textarea" rows={2} value={description} onChange={e => setDescription(e.target.value)} />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-outline" style={{ flex: 1 }}>
                  ยกเลิก
                </button>
                <button type="submit" className="btn btn-gold" style={{ flex: 2 }}>
                  บันทึกข้อมูลรถเกี่ยว
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
