import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import { ROUTES, type Role, ROLES } from '@constants/index';
import { hasRole } from '@utils/permissions';
import { AuthLayout } from '@layouts/AuthLayout';
import { DashboardLayout } from '@layouts/DashboardLayout';

// Lazy load screens
const Home = lazy(() => import('@screens/Home/Home'));
const Login = lazy(() => import('@screens/auth/Login/Login'));
const Register = lazy(() => import('@screens/auth/Register/Register'));
const Unauthorized = lazy(() => import('@screens/auth/Unauthorized'));

// Dashboards
const UserDashboard = lazy(() => import('@screens/dashboard/UserDashboard'));
const AdminDashboard = lazy(() => import('@screens/admin/AdminDashboard'));
const SuperAdminDashboard = lazy(() => import('@screens/super-admin/SuperAdminDashboard'));
const ClientsView = lazy(() => import('@screens/super-admin/ClientsView'));
const FormBuilder = lazy(() => import('@screens/super-admin/components/FormBuilder'));

// Modules
const AppsScreen = lazy(() => import('@screens/apps/AppsScreen'));
const TeamScreen = lazy(() => import('@screens/team/TeamScreen'));
const TrainingScreen = lazy(() => import('@screens/training/TrainingScreen'));

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, profile, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to={ROUTES.LOGIN} replace />;

  if (allowedRoles && !hasRole(profile?.role, allowedRoles)) {
    return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (user) return <Navigate to={ROUTES.DASHBOARD} replace />;
  
  return <AuthLayout>{children}</AuthLayout>;
};

export const AppRoutes = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Public Routes */}
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.LOGIN} element={<PublicRoute><Login /></PublicRoute>} />
        <Route path={ROUTES.REGISTER} element={<PublicRoute><Register /></PublicRoute>} />
        
        {/* Protected Routes */}
        <Route 
          path={ROUTES.DASHBOARD} 
          element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} 
        />
        
        <Route 
          path={ROUTES.APPS} 
          element={<ProtectedRoute><AppsScreen /></ProtectedRoute>} 
        />
        
        <Route 
          path={ROUTES.TEAM} 
          element={<ProtectedRoute><TeamScreen /></ProtectedRoute>} 
        />
        
        <Route 
          path={ROUTES.TRAINING} 
          element={<ProtectedRoute><TrainingScreen /></ProtectedRoute>} 
        />

        <Route 
          path={ROUTES.ADMIN_PANEL} 
          element={
            <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN, ROLES.ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Super Admin Section with Nested Routes */}
        <Route 
          path={ROUTES.SUPER_ADMIN} 
          element={
            <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
              <SuperAdminDashboard />
            </ProtectedRoute>
          } 
        >
          <Route index element={<Navigate to={ROUTES.SUPER_ADMIN_CLIENTS} replace />} />
          <Route path="client" element={<ClientsView />} />
          <Route path="form" element={<FormBuilder />} />
        </Route>

        <Route path={ROUTES.UNAUTHORIZED} element={<Unauthorized />} />
        
        {/* Default Redirect */}
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </Suspense>
  );
};
