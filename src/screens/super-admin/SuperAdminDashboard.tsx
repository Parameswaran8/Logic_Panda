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
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px', 
          marginBottom: '40px' 
        }}
      >
        <StatCard icon={<Building size={24} />} value="80" label="Companies" color="#ecfdf5" iconColor="#10b981" />
        <StatCard icon={<Users size={24} />} value="590" label="Active Users" color="#f0f9ff" iconColor="#0ea5e9" />
        <StatCard icon={<Package size={24} />} value="9" label="Products" color="#fef2f2" iconColor="#ef4444" />
        <StatCard icon={<Layers size={24} />} value="7" label="Categories" color="#fffbeb" iconColor="#f59e0b" />
        <StatCard icon={<ShieldCheck size={24} />} value="704" label="Access Grants" color="#f5f3ff" iconColor="#8b5cf6" />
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
          label="Clients" 
          icon={<Building size={16} />} 
          active={location.pathname === ROUTES.SUPER_ADMIN_CLIENTS || location.pathname === ROUTES.SUPER_ADMIN} 
          onClick={() => navigate(ROUTES.SUPER_ADMIN_CLIENTS)} 
        />
        <TabItem 
          label="Form Builder" 
          icon={<ClipboardList size={16} />} 
          active={location.pathname === ROUTES.SUPER_ADMIN_FORMS} 
          onClick={() => navigate(ROUTES.SUPER_ADMIN_FORMS)} 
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

const StatCard: React.FC<{ icon: React.ReactNode; value: string; label: string; color: string; iconColor: string }> = ({ 
  icon, value, label, color, iconColor 
}) => (
  <div style={{ 
    backgroundColor: 'white', 
    padding: '24px', 
    borderRadius: '16px', 
    border: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  }}>
    <div style={{ 
      width: '48px', 
      height: '48px', 
      backgroundColor: color, 
      borderRadius: '12px', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      color: iconColor
    }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: '1.5rem', fontWeight: '800', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '4px' }}>{label}</div>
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
