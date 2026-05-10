import React from 'react';
import { useAuth } from '@context/AuthContext';
import { ROLES } from '@constants/index';
import SuperAdminDashboard from './SuperAdminDashboard';
import AdminDashboard from './AdminDashboard';
import UserDashboard from './UserDashboard';

const Dashboard: React.FC = () => {
  const { profile } = useAuth();

  switch (profile?.role) {
    case ROLES.SUPER_ADMIN:
      return <SuperAdminDashboard />;
    case ROLES.ADMIN:
      return <AdminDashboard />;
    case ROLES.USER:
      return <UserDashboard />;
    default:
      return <div>Loading your workspace...</div>;
  }
};

export default Dashboard;
