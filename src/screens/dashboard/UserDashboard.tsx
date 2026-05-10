import React from 'react';
import { CheckCircle, Clock, MessageSquare } from 'lucide-react';

const UserDashboard: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: '32px' }}>My Workspace</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <CheckCircle color="var(--primary)" />
          <h3>Completed Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>12</p>
        </div>
        <div className="glass-card" style={{ padding: '24px' }}>
          <Clock color="var(--primary)" />
          <h3>Pending Approvals</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>3</p>
        </div>
        <div className="glass-card" style={{ padding: '24px' }}>
          <MessageSquare color="var(--primary)" />
          <h3>Messages</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>5</p>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
