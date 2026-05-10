import React from 'react';
import { Users, UserPlus, Search, MoreVertical, Shield, Mail } from 'lucide-react';

const TeamScreen: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>Our Team</h1>
          <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Manage your organization's directory and member permissions.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary">
            <Mail size={18} /> Send Bulk Invite
          </button>
          <button className="btn btn-primary">
            <UserPlus size={18} /> Add Member
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
            <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search by name, email or role..." 
              className="input-field"
              style={{ paddingLeft: '42px', backgroundColor: '#f9fafb' }} 
            />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
             <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Filter:</span>
             <select style={{ border: 'none', background: 'none', fontWeight: '600', cursor: 'pointer', outline: 'none' }}>
                <option>All Members</option>
                <option>Admins</option>
                <option>Users</option>
             </select>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: '#fafafa' }}>
              <th style={thStyle}>Member</th>
              <th style={thStyle}>Role</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Last Active</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <TeamRow name="Hare Krishn" email="hare@logicpanda.com" role="Super Admin" status="Active" activeAt="Just now" />
            <TeamRow name="John Doe" email="john@acme.com" role="Admin" status="Active" activeAt="2 hours ago" />
            <TeamRow name="Sarah Connor" email="sarah@skynet.com" role="User" status="Away" activeAt="1 day ago" />
            <TeamRow name="Arthur Dent" email="arthur@guide.com" role="User" status="Inactive" activeAt="5 days ago" />
          </tbody>
        </table>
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

const TeamRow: React.FC<{ name: string; email: string; role: string; status: string; activeAt: string }> = ({
  name, email, role, status, activeAt
}) => (
  <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
    <td style={{ padding: '16px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '36px', height: '36px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: 'white', fontSize: '0.9rem' }}>
          {name.charAt(0)}
        </div>
        <div>
          <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{name}</div>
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
        backgroundColor: status === 'Active' ? '#dcfce7' : status === 'Away' ? '#fef3c7' : '#f3f4f6', 
        color: status === 'Active' ? '#166534' : status === 'Away' ? '#92400e' : '#6b7280', 
        borderRadius: '999px', 
        fontWeight: '700' 
      }}>
        {status}
      </span>
    </td>
    <td style={{ padding: '16px 24px', color: '#6b7280', fontSize: '0.875rem' }}>{activeAt}</td>
    <td style={{ padding: '16px 24px' }}>
      <MoreVertical size={18} color="#9ca3af" style={{ cursor: 'pointer' }} />
    </td>
  </tr>
);

export default TeamScreen;
