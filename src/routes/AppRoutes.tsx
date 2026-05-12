import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoadingScreen } from '@components/common/LoadingScreen';
import { useAuth } from '@context/AuthContext';
import { ROUTES, type Role, ROLES } from '@constants/index';
import { hasRole } from '@utils/permissions';
import { AuthLayout } from '@layouts/AuthLayout';
import { DashboardLayout } from '@layouts/DashboardLayout';

// Core screens
import Home from '@screens/Home/Home';
import Login from '@screens/auth/Login/Login';
import Register from '@screens/auth/Register/Register';
import Unauthorized from '@screens/auth/Unauthorized';

// Dashboards
import UserDashboard from '@screens/dashboard/UserDashboard';
import AdminDashboard from '@screens/admin/AdminDashboard';
import SuperAdminDashboard from '@screens/super-admin/SuperAdminDashboard';

// Lazy load remaining complex modules
const Registrations = lazy(() => import('@screens/super-admin/Registrations'));
const FormBuilder = lazy(() => import('@screens/super-admin/components/FormBuilder'));
const AppsScreen = lazy(() => import('@screens/apps/AppsScreen'));
const TeamScreen = lazy(() => import('@screens/team/TeamScreen'));
const TrainingScreen = lazy(() => import('@screens/training/TrainingScreen'));

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, profile, loading } = useAuth();


  if (!user) return <Navigate to={ROUTES.LOGIN} replace />;

  if (allowedRoles && !hasRole(profile?.role, allowedRoles)) {
    return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
};

const PublicRoute: React.FC<{ 
  children: React.ReactNode; 
  layoutProps?: { showThemeToggle?: boolean; showBackButton?: boolean; isFullPage?: boolean; headerContent?: React.ReactNode };
  noLayout?: boolean;
}> = ({ children, layoutProps, noLayout = false }) => {
  const { user, loading } = useAuth();
  

  if (user) return <Navigate to={ROUTES.DASHBOARD} replace />;
  
  if (noLayout) return <>{children}</>;
  
  return <AuthLayout {...layoutProps}>{children}</AuthLayout>;
};

export const AppRoutes = () => {
  return (
    <Suspense fallback={<div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}><div style={{ width: '32px', height: '32px', border: '3px solid #f3f4f6', borderTopColor: '#99c12a', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div><style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style></div>}>
      <Routes>
        {/* Public Routes */}
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.LOGIN} element={<PublicRoute><Login /></PublicRoute>} />
        <Route 
          path={ROUTES.REGISTER} 
          element={
            <PublicRoute noLayout={true}>
              <Register />
            </PublicRoute>
          } 
        />
        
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
          <Route path="registration" element={<Registrations />} />
        </Route>

        <Route 
          path="/super-admin/form/:formType?" 
          element={
            <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
              <FormBuilder />
            </ProtectedRoute>
          } 
        />

        <Route path={ROUTES.UNAUTHORIZED} element={<Unauthorized />} />
        
        {/* Default Redirect */}
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </Suspense>
  );
};
