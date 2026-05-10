import React from 'react';
import { Grid, Search, Plus, ExternalLink } from 'lucide-react';

const AppsScreen: React.FC = () => {
  const apps = [
    { id: 1, name: 'Form Builder', category: 'Productivity', status: 'Active', icon: '📝' },
    { id: 2, name: 'Inventory Manager', category: 'Operations', status: 'Beta', icon: '📦' },
    { id: 3, name: 'CRM Connect', category: 'Sales', status: 'Active', icon: '🤝' },
    { id: 4, name: 'HR Portal', category: 'HR', status: 'Maintenance', icon: '👥' },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>Apps Marketplace</h1>
          <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Explore and manage integrated applications for your organization.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={20} /> Request New App
        </button>
      </div>

      <div style={{ position: 'relative', marginBottom: '32px' }}>
        <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
        <input 
          type="text" 
          placeholder="Search apps by name, category or status..." 
          className="input-field"
          style={{ paddingLeft: '48px', backgroundColor: 'white' }} 
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {apps.map(app => (
          <div key={app.id} style={{ 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            border: '1px solid #e5e7eb', 
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            transition: 'transform 0.2s ease',
            cursor: 'pointer'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '2.5rem' }}>{app.icon}</div>
              <span style={{ 
                fontSize: '0.7rem', 
                padding: '4px 10px', 
                backgroundColor: app.status === 'Active' ? '#dcfce7' : '#f3f4f6', 
                color: app.status === 'Active' ? '#166534' : '#6b7280', 
                borderRadius: '999px', 
                fontWeight: '700',
                textTransform: 'uppercase'
              }}>
                {app.status}
              </span>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '4px' }}>{app.name}</h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{app.category}</p>
            </div>
            <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '16px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '600' }}>Launch App</span>
              <ExternalLink size={16} color="var(--primary)" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppsScreen;
