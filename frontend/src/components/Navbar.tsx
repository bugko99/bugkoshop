import type { FC } from 'react';
import { Tractor, Calendar, ShieldCheck, RefreshCw, LogOut, User } from 'lucide-react';

interface NavbarProps {
  activeTab: 'fleet' | 'calendar' | 'admin';
  setActiveTab: (tab: 'fleet' | 'calendar' | 'admin') => void;
  onResetData: () => void;
  bookingCount: number;
  isBackendConnected: boolean;
  userRole: 'user' | 'admin';
  onAdminTabClick: () => void;
  onLogout: () => void;
}

export const Navbar: FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onResetData,
  bookingCount,
  isBackendConnected,
  userRole,
  onAdminTabClick,
  onLogout,
}) => {
  return (
    <header style={{
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: `1px solid ${userRole === 'admin' ? 'rgba(245,158,11,0.35)' : '#334155'}`,
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '0.85rem 1.5rem',
      transition: 'border-color 0.3s',
    }}>
      {/* Admin Mode Banner */}
      {userRole === 'admin' && (
        <div style={{
          background: 'linear-gradient(90deg, rgba(245,158,11,0.15), rgba(245,158,11,0.08), rgba(245,158,11,0.15))',
          borderBottom: '1px solid rgba(245,158,11,0.2)',
          padding: '0.3rem 1.5rem',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: '#fbbf24',
          fontWeight: 600,
          marginBottom: '-0.85rem',
          marginLeft: '-1.5rem',
          marginRight: '-1.5rem',
          marginTop: '-0.85rem',
          letterSpacing: '0.05em',
        }}>
          🛡️ โหมดผู้ดูแลระบบ (Admin Mode) — มีสิทธิ์จัดการข้อมูลทั้งหมด
        </div>
      )}

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        paddingTop: userRole === 'admin' ? '0.85rem' : '0',
      }}>
        {/* Brand Logo */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
          onClick={() => setActiveTab('fleet')}
        >
          <div style={{
            background: userRole === 'admin'
              ? 'linear-gradient(135deg, #d97706, #f59e0b)'
              : 'linear-gradient(135deg, #10b981, #d97706)',
            padding: '0.65rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: userRole === 'admin'
              ? '0 0 15px rgba(245, 158, 11, 0.5)'
              : '0 0 15px rgba(16, 185, 129, 0.4)',
            transition: 'all 0.3s',
          }}>
            <Tractor size={28} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.01em' }}>
                Rice Harvest Hub
              </h1>
              <span style={{
                fontSize: '0.7rem',
                background: 'rgba(245, 158, 11, 0.2)',
                color: '#fbbf24',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                padding: '0.1rem 0.4rem',
                borderRadius: '6px',
                fontWeight: 600,
              }}>
                ระบบจองรถเกี่ยวข้าว
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}>
              บริการจองรถเกี่ยวข้าวแบบกระสอบ & แบบอุ้ม ทั่วไทย
            </p>
          </div>
        </div>

        {/* View Mode Navigation Tabs */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: '#1e293b',
          padding: '0.35rem',
          borderRadius: '12px',
          border: '1px solid #334155',
        }}>
          <button
            onClick={() => setActiveTab('fleet')}
            className={`btn ${activeTab === 'fleet' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              border: activeTab === 'fleet' ? 'none' : 'transparent',
              fontSize: '0.875rem',
              padding: '0.5rem 0.9rem',
            }}
          >
            <Tractor size={17} />
            <span>รถเกี่ยวข้าวทั้งหมด</span>
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`btn ${activeTab === 'calendar' ? 'btn-primary' : 'btn-outline'}`}
            style={{
              border: activeTab === 'calendar' ? 'none' : 'transparent',
              fontSize: '0.875rem',
              padding: '0.5rem 0.9rem',
              position: 'relative',
            }}
          >
            <Calendar size={17} />
            <span>ปฏิทินคิวงาน</span>
            {bookingCount > 0 && (
              <span style={{
                background: '#f59e0b',
                color: '#0f172a',
                fontSize: '0.7rem',
                fontWeight: 700,
                borderRadius: '10px',
                padding: '0.05rem 0.4rem',
                marginLeft: '0.2rem',
              }}>
                {bookingCount}
              </span>
            )}
          </button>

          {/* Admin Tab - requires login */}
          <button
            onClick={onAdminTabClick}
            className={`btn ${activeTab === 'admin' ? 'btn-gold' : 'btn-outline'}`}
            style={{
              border: activeTab === 'admin' ? 'none' : 'transparent',
              fontSize: '0.875rem',
              padding: '0.5rem 0.9rem',
              position: 'relative',
            }}
          >
            <ShieldCheck size={17} />
            <span>จัดการระบบ (เจ้าของรถ)</span>
            {/* Lock indicator when not admin */}
            {userRole !== 'admin' && (
              <span style={{
                fontSize: '0.65rem',
                background: 'rgba(100,116,139,0.3)',
                color: '#94a3b8',
                padding: '0.05rem 0.3rem',
                borderRadius: '4px',
                marginLeft: '0.15rem',
              }}>
                🔒
              </span>
            )}
          </button>
        </nav>

        {/* Right Side: Status + Role + Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* User Role Badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: userRole === 'admin'
              ? 'rgba(245, 158, 11, 0.15)'
              : 'rgba(14, 165, 233, 0.15)',
            border: `1px solid ${userRole === 'admin' ? 'rgba(245,158,11,0.4)' : 'rgba(14,165,233,0.4)'}`,
            padding: '0.35rem 0.65rem',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: userRole === 'admin' ? '#fbbf24' : '#38bdf8',
            transition: 'all 0.3s',
          }}>
            {userRole === 'admin' ? <ShieldCheck size={13} /> : <User size={13} />}
            <span>{userRole === 'admin' ? 'Admin (เจ้าของรถ)' : 'User (เกษตรกร)'}</span>
          </div>

          {/* Backend Status Badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: isBackendConnected ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            border: `1px solid ${isBackendConnected ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
            padding: '0.35rem 0.65rem',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: isBackendConnected ? '#34d399' : '#f87171',
          }}>
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: isBackendConnected ? '#34d399' : '#f87171',
              boxShadow: isBackendConnected ? '0 0 6px #34d399' : '0 0 6px #f87171',
            }}></span>
            <span>{isBackendConnected ? 'Backend (:5000)' : 'Offline'}</span>
          </div>

          {/* Admin Actions */}
          {userRole === 'admin' && (
            <>
              <button
                onClick={onResetData}
                title="รีเซ็ตเป็นข้อมูลสาธิต"
                className="btn btn-outline"
                style={{ fontSize: '0.8rem', padding: '0.45rem 0.75rem', color: '#94a3b8' }}
              >
                <RefreshCw size={14} />
                <span>รีเซ็ต DB</span>
              </button>

              <button
                onClick={onLogout}
                title="ออกจากโหมดผู้ดูแล"
                className="btn btn-outline"
                style={{
                  fontSize: '0.8rem',
                  padding: '0.45rem 0.75rem',
                  color: '#f87171',
                  borderColor: 'rgba(239,68,68,0.3)',
                }}
              >
                <LogOut size={14} />
                <span>ออกจากระบบ</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
