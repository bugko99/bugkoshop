import type { FC } from 'react';
import type { FleetStatsSummary } from '../types';
import { CheckCircle2, Clock, Wrench, Sprout, Banknote, Tractor } from 'lucide-react';

interface FleetStatsProps {
  stats: FleetStatsSummary;
  selectedStatusFilter: string;
  onSelectStatusFilter: (status: string) => void;
}

export const FleetStats: FC<FleetStatsProps> = ({
  stats,
  selectedStatusFilter,
  onSelectStatusFilter,
}) => {
  const statCards = [
    {
      id: 'all',
      title: 'รถเกี่ยวทั้งหมด',
      value: `${stats.totalHarvesters} คัน`,
      icon: Tractor,
      color: '#38bdf8',
      bg: 'rgba(56, 189, 248, 0.1)',
      border: 'rgba(56, 189, 248, 0.3)',
      filterKey: 'all',
    },
    {
      id: 'available',
      title: 'สถานะ "ว่าง"',
      value: `${stats.availableCount} คัน`,
      icon: CheckCircle2,
      color: '#34d399',
      bg: 'rgba(52, 211, 153, 0.1)',
      border: 'rgba(52, 211, 153, 0.3)',
      filterKey: 'available',
    },
    {
      id: 'booked',
      title: 'สถานะ "ไม่ว่าง (ติดงาน)"',
      value: `${stats.bookedCount} คัน`,
      icon: Clock,
      color: '#fbbf24',
      bg: 'rgba(251, 191, 36, 0.1)',
      border: 'rgba(251, 191, 36, 0.3)',
      filterKey: 'booked',
    },
    {
      id: 'maintenance',
      title: 'สถานะ "ซ่อมแซม"',
      value: `${stats.maintenanceCount} คัน`,
      icon: Wrench,
      color: '#f87171',
      bg: 'rgba(248, 113, 113, 0.1)',
      border: 'rgba(248, 113, 113, 0.3)',
      filterKey: 'maintenance',
    },
    {
      id: 'rai',
      title: 'พื้นที่เกี่ยวรวมสะสม',
      value: `${stats.totalHarvestedRai.toLocaleString()} ไร่`,
      icon: Sprout,
      color: '#a7f3d0',
      bg: 'rgba(16, 185, 129, 0.15)',
      border: 'rgba(16, 185, 129, 0.4)',
      filterKey: null,
    },
    {
      id: 'revenue',
      title: 'มูลค่ารับงานรวม',
      value: `฿${stats.totalRevenue.toLocaleString()}`,
      icon: Banknote,
      color: '#fde047',
      bg: 'rgba(245, 158, 11, 0.15)',
      border: 'rgba(245, 158, 11, 0.4)',
      filterKey: null,
    },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '1rem',
      marginBottom: '2rem',
    }}>
      {statCards.map((card) => {
        const Icon = card.icon;
        const isClickable = card.filterKey !== null;
        const isSelected = selectedStatusFilter === card.filterKey;

        return (
          <div
            key={card.id}
            onClick={() => isClickable && card.filterKey && onSelectStatusFilter(card.filterKey)}
            className="glass-card"
            style={{
              padding: '1.1rem',
              cursor: isClickable ? 'pointer' : 'default',
              borderColor: isSelected ? card.color : card.border,
              background: isSelected ? card.bg : undefined,
              boxShadow: isSelected ? `0 0 15px ${card.color}40` : undefined,
              transform: isSelected ? 'translateY(-2px)' : undefined,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500 }}>
                {card.title}
              </span>
              <div style={{
                background: card.bg,
                color: card.color,
                padding: '0.4rem',
                borderRadius: '8px',
                display: 'flex',
              }}>
                <Icon size={18} />
              </div>
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#f8fafc' }}>
              {card.value}
            </div>
            {isClickable && (
              <div style={{ fontSize: '0.725rem', color: isSelected ? card.color : '#64748b', marginTop: '0.25rem' }}>
                {isSelected ? '✓ กำลังกรองสถานะนี้' : 'คลิกเพื่อกรอง'}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
