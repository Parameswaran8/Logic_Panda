import React from 'react';
import { Building, Plus, Search, MoreVertical } from 'lucide-react';

const ClientsView: React.FC = () => {
  return (
    <>
      {/* Sub Navigation */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button style={{ 
          padding: '8px 16px', 
          backgroundColor: '#f0fdf4', 
          color: '#166534', 
          border: '1px solid #dcfce7', 
          borderRadius: '8px', 
          fontSize: '0.875rem', 
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Building size={16} />
          Companies
        </button>
        <button style={{ 
          padding: '8px 16px', 
          backgroundColor: 'white', 
          color: '#6b7280', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px', 
          fontSize: '0.875rem', 
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Building size={16} />
          Users Management
        </button>
      </div>

      {/* Main Table Card */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        border: '1px solid #e5e7eb',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Building size={24} />
              Companies & Users
            </h2>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '4px' }}>
              Select a company to manage its users, or bulk import via CSV / Google Sheet
            </p>
          </div>
          <button style={{ 
            width: '40px', 
            height: '40px', 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            cursor: 'pointer'
          }}>
            <Plus size={24} />
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ padding: '16px 24px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search companies..." 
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
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: '#fafafa' }}>
                <th style={thStyle}>Company</th>
                <th style={thStyle}>Domain</th>
                <th style={thStyle}>Plan</th>
                <th style={thStyle}>Expiry</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Users</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <TableRow name="Acme Corp" domain="acme.com" plan="Enterprise" expiry="24 Dec 2026" status="Active" users="42" />
              <TableRow name="Globex" domain="globex.io" plan="Professional" expiry="12 Jan 2027" status="Active" users="18" />
              <TableRow name="Soylent Corp" domain="soylent.com" plan="Startup" expiry="15 Mar 2026" status="Inactive" users="5" />
            </tbody>
          </table>
        </div>
      </div>
    </>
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

const TableRow: React.FC<{ name: string; domain: string; plan: string; expiry: string; status: string; users: string }> = ({
  name, domain, plan, expiry, status, users
}) => (
  <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
    <td style={{ padding: '16px 24px' }}>
      <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>{name}</div>
    </td>
    <td style={{ padding: '16px 24px', color: '#6b7280', fontSize: '0.875rem' }}>{domain}</td>
    <td style={{ padding: '16px 24px' }}>
      <span style={{ fontSize: '0.75rem', padding: '4px 10px', backgroundColor: '#f3f4f6', borderRadius: '6px', fontWeight: '500' }}>{plan}</span>
    </td>
    <td style={{ padding: '16px 24px', color: '#6b7280', fontSize: '0.875rem' }}>{expiry}</td>
    <td style={{ padding: '16px 24px' }}>
      <span style={{ 
        fontSize: '0.75rem', 
        padding: '4px 10px', 
        backgroundColor: status === 'Active' ? '#dcfce7' : '#fee2e2', 
        color: status === 'Active' ? '#166534' : '#ef4444', 
        borderRadius: '999px', 
        fontWeight: '600' 
      }}>
        {status}
      </span>
    </td>
    <td style={{ padding: '16px 24px', color: '#6b7280', fontSize: '0.875rem' }}>{users}</td>
    <td style={{ padding: '16px 24px' }}>
      <MoreVertical size={18} color="#9ca3af" style={{ cursor: 'pointer' }} />
    </td>
  </tr>
);

export default ClientsView;
