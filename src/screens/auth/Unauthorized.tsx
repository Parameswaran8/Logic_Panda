import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@constants/index';
import { Button } from '@components/ui/Button';
import { ShieldAlert } from 'lucide-react';

const Unauthorized: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <ShieldAlert size={64} color="var(--error)" style={{ marginBottom: '24px' }} />
      <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Access Denied</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
        You do not have permission to view this page. Please contact your administrator if you believe this is an error.
      </p>
      <Link to={ROUTES.DASHBOARD}>
        <Button>Back to Dashboard</Button>
      </Link>
    </div>
  );
};

export default Unauthorized;
