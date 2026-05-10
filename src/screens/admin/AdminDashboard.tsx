import React from 'react';
import { 
  Users, 
  Settings, 
  FileText, 
  Clock, 
  MoreVertical,
  Plus,
  Search,
  UserPlus,
  Mail,
  Shield
} from 'lucide-react';
import { useAuth } from '@context/AuthContext';

const AdminDashboard: React.FC = () => {
  const { profile } = useAuth();

  return (
    <div>
      {/* Header Section */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>Company Dashboard</h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
          Welcome back, {profile?.fullName}. Manage your team and company data for <strong>{profile?.companyName}</strong>.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '20px', 
        marginBottom: '40px' 
      }}>
        <StatCard icon={<Users size={24} />} value="24" label="Team Members" color="#f0f9ff" iconColor="#0ea5e9" />
        <StatCard icon={<Clock size={24} />} value="12" label="Pending Tasks" color="#fff7ed" iconColor="#f97316" />
        <StatCard icon={<FileText size={24} />} value="156" label="Records Created" color="#f5f3ff" iconColor="#8b5cf6" />
      </div>

      {/* Team Table Card */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Users size={24} />
              Team Management
            </h2>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '4px' }}>
              Manage users and assign permissions within your organization.
            </p>
          </div>
          <button style={{ 
            padding: '10px 20px', 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            <UserPlus size={18} />
            Invite Member
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ padding: '16px 24px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search team members..." 
              style={{ 
                width: '100%', 
                padding: '12px 12px 12px 42px', 
                border: '1px solid #e5e7eb', 
                borderRadius: '12px',
                fontSize: '0.875rem',
                backgroundColor: '#f9fafb'
              }} 
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: '#fafafa' }}>
                <th style={thStyle}>Member</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Joined</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <TeamRow name="Jane Smith" email="jane@acme.com" role="Admin" status="Active" joined="12 May 2024" />
              <TeamRow name="Bob Johnson" email="bob@acme.com" role="User" status="Active" joined="15 May 2024" />
              <TeamRow name="Alice Williams" email="alice@acme.com" role="User" status="Away" joined="20 May 2024" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const thStyle: React.CSSProperties = {
  textAlign: 'left',
  padding: '16px 24px',
  fontSize: '0.75rem',
  fontWeight: '600',
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: '0.05em'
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

const TeamRow: React.FC<{ name: string; email: string; role: string; status: string; joined: string }> = ({
  name, email, role, status, joined
}) => (
  <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
    <td style={{ padding: '16px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '32px', height: '32px', backgroundColor: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600', color: '#64748b' }}>
          {name.charAt(0)}
        </div>
        <div>
          <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>{name}</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{email}</div>
        </div>
      </div>
    </td>
    <td style={{ padding: '16px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', color: '#4b5563' }}>
        <Shield size={14} color="#9ca3af" />
        {role}
      </div>
    </td>
    <td style={{ padding: '16px 24px' }}>
      <span style={{ 
        fontSize: '0.75rem', 
        padding: '4px 10px', 
        backgroundColor: status === 'Active' ? '#dcfce7' : '#fef3c7', 
        color: status === 'Active' ? '#166534' : '#92400e', 
        borderRadius: '999px', 
        fontWeight: '600' 
      }}>
        {status}
      </span>
    </td>
    <td style={{ padding: '16px 24px', color: '#6b7280', fontSize: '0.875rem' }}>{joined}</td>
    <td style={{ padding: '16px 24px' }}>
      <MoreVertical size={18} color="#9ca3af" style={{ cursor: 'pointer' }} />
    </td>
  </tr>
);

export default AdminDashboard;
