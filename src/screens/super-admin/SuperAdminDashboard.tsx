import React from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { 
  Building, 
  Users, 
  Package, 
  Layers, 
  ShieldCheck, 
  ArrowRightLeft,
  Headphones,
  LayoutGrid,
  Video,
  ClipboardList
} from 'lucide-react';
import { ROUTES } from '@constants/index';
import FormBuilder from './components/FormBuilder';



const SuperAdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div>
      {/* Header Section */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '8px' }}>Admin Panel</h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Manage companies, users, products, and access permissions.</p>
      </div>

      {/* Stats Grid */}
      <div 
        className="responsive-grid"
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
          gap: '16px', 
          marginBottom: '32px' 
        }}
      >
        <StatCard 
          label="TOTAL COMPANIES" 
          value="80" 
          subtitle="ACTIVE PARTNERS" 
          progress={75}
          color="var(--primary)"
        />
        <StatCard 
          label="ACTIVE USERS" 
          value="590" 
          subtitle="TOTAL REGISTERED" 
          progress={85}
          color="var(--primary)"
        />
        <StatCard 
          label="TOTAL PRODUCTS" 
          value="9" 
          subtitle="LIVE & SCHEDULED" 
          progress={60}
          color="var(--primary)"
        />
        <StatCard 
          label="ACCESS GRANTS" 
          value="704" 
          subtitle="SECURITY PERMISSIONS" 
          progress={92}
          color="var(--primary)"
        />
      </div>

      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: '20px', 
        borderBottom: '1px solid #e5e7eb', 
        marginBottom: '32px',
        paddingBottom: '4px',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        msOverflowStyle: 'none',
        scrollbarWidth: 'none'
      }}>
        <TabItem 
          label="Registrations" 
          icon={<ClipboardList size={16} />} 
          active={location.pathname === ROUTES.SUPER_ADMIN_CLIENTS || location.pathname === ROUTES.SUPER_ADMIN} 
          onClick={() => navigate(ROUTES.SUPER_ADMIN_CLIENTS)} 
        />
        <TabItem label="Catalog" icon={<LayoutGrid size={16} />} />
        <TabItem label="Plans" icon={<ShieldCheck size={16} />} />
        <TabItem label="Zoom" icon={<Video size={16} />} />
        <TabItem label="Change Reque..." icon={<ArrowRightLeft size={16} />} />
        <TabItem label="Helpdesk" icon={<Headphones size={16} />} />
      </div>

      <Outlet />
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; subtitle: string; progress: number; color: string }> = ({ 
  label, value, subtitle, progress, color 
}) => (
  <div style={{ 
    backgroundColor: 'white', 
    padding: '14px 20px', 
    borderRadius: '16px', 
    border: '1px solid #eef2f6',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.02)',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <div style={{ flex: 1 }}>
      <div style={{ 
        fontSize: '0.65rem', 
        fontWeight: '800', 
        color: color, 
        textTransform: 'uppercase', 
        letterSpacing: '0.05em',
        marginBottom: '8px'
      }}>
        {label}
      </div>
      <div style={{ 
        fontSize: '1.4rem', 
        fontWeight: '800', 
        color: '#1e293b', 
        lineHeight: 1,
        marginBottom: '4px',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}>
        {value}
      </div>
      <div style={{ 
        fontSize: '0.6rem', 
        color: '#94a3b8', 
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.025em'
      }}>
        {subtitle}
      </div>
      <div style={{ 
        width: '16px', 
        height: '2px', 
        backgroundColor: color, 
        marginTop: '8px',
        borderRadius: '2px' 
      }} />
    </div>

    {/* Circular Progress Indicator */}
    <div style={{ position: 'relative', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="36" height="36" viewBox="0 0 36 36">
        <circle 
          cx="18" cy="18" r="15" 
          fill="none" 
          stroke="#f1f5f9" 
          strokeWidth="3" 
        />
        <circle 
          cx="18" cy="18" r="15" 
          fill="none" 
          stroke={color} 
          strokeWidth="3" 
          strokeDasharray={`${2 * Math.PI * 15 * (progress / 100)} ${2 * Math.PI * 15}`}
          strokeDashoffset="0"
          strokeLinecap="round"
          transform="rotate(-90 18 18)"
        />
      </svg>
      <div style={{ position: 'absolute', fontSize: '0.55rem', fontWeight: '800', color: '#94a3b8' }}>
        {progress}%
      </div>
    </div>
  </div>
);

const TabItem: React.FC<{ label: string; icon: React.ReactNode; active?: boolean; onClick?: () => void }> = ({ 
  label, icon, active, onClick 
}) => (
  <div 
    onClick={onClick}
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '8px', 
      padding: '12px 4px', 
      color: active ? '#111827' : '#6b7280', 
      fontWeight: active ? '600' : '500',
      fontSize: '0.875rem',
      borderBottom: active ? '2px solid var(--primary)' : 'none',
      cursor: 'pointer'
    }}
  >
    {icon}
    {label}
  </div>
);

export default SuperAdminDashboard;
