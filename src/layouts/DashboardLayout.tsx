import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LogOut, 
  LayoutDashboard, 
  User as UserIcon, 
  Settings, 
  Building, 
  ShieldCheck,
  Users,
  Grid,
  Video,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Bell,
  Home as HomeIcon,
  Moon,
  Sun,
  Menu,
  X,
  ClipboardList,
  LayoutGrid
} from 'lucide-react';
import { useAuth } from '@context/AuthContext';
import { useTheme } from '@context/ThemeContext';
import { authService } from '@services/firebase/firebase.service';
import { ROUTES, ROLES } from '@constants/index';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { profile } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFormBuilderOpen, setIsFormBuilderOpen] = useState(location.pathname.startsWith('/super-admin/form'));
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 1024;
  const sidebarWidth = isSidebarOpen ? '260px' : '80px';

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate(ROUTES.LOGIN);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9fafb', color: '#111827', maxWidth: '100vw' }}>
      {/* Mobile Overlay */}
      {isMobile && isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            backdropFilter: 'blur(4px)',
            transition: 'opacity 0.3s ease'
          }}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        width: isMobile ? '260px' : sidebarWidth,
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        height: '100vh',
        zIndex: 1100,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: (isMobile && !isMobileMenuOpen) ? 'translateX(-100%)' : 'translateX(0)',
        visibility: (isMobile && !isMobileMenuOpen) ? 'hidden' : 'visible'
      }}>
        {/* Sidebar Header */}
        <div style={{ 
          padding: '20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: isSidebarOpen || isMobile ? 'space-between' : 'center', 
          borderBottom: '1px solid #f3f4f6',
          height: '64px'
        }}>
          {(isSidebarOpen || isMobile) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
              <div style={{ minWidth: '32px', width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <ShieldCheck size={20} />
              </div>
              <div style={{ whiteSpace: 'nowrap' }}>
                <div style={{ fontWeight: '800', fontSize: '1rem', lineHeight: 1 }}>LOGIC PANDA</div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                  {profile?.role === ROLES.SUPER_ADMIN ? 'Super Admin Portal' : 
                   profile?.role === ROLES.ADMIN ? 'Admin Portal' : 'User Portal'}
                </div>
              </div>
            </div>
          )}
          {!isSidebarOpen && !isMobile && (
             <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <ShieldCheck size={20} />
            </div>
          )}
          
          <button 
            onClick={isMobile ? () => setIsMobileMenuOpen(false) : toggleSidebar}
            style={{ 
              background: '#f3f4f6', 
              border: 'none', 
              color: '#6b7280', 
              cursor: 'pointer',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: isSidebarOpen || isMobile ? '10px' : '0px',
              position: !isSidebarOpen && !isMobile ? 'absolute' : 'static',
              right: '-14px',
              top: '18px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              zIndex: 1200
            }}
          >
            {isMobile ? <X size={16} /> : (isSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />)}
          </button>
        </div>

        {/* Sidebar Menu */}
        <nav style={{ flex: 1, padding: '20px 12px', overflowY: 'auto', overflowX: 'hidden' }}>
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            collapsed={!isSidebarOpen && !isMobile} 
            onClick={() => navigate(ROUTES.DASHBOARD)}
            active={location.pathname === ROUTES.DASHBOARD}
          />
          <SidebarItem 
            icon={<Grid size={20} />} 
            label="Apps" 
            collapsed={!isSidebarOpen && !isMobile} 
            onClick={() => navigate(ROUTES.APPS)}
            active={location.pathname === ROUTES.APPS}
          />
          <SidebarItem 
            icon={<Users size={20} />} 
            label="My Team" 
            collapsed={!isSidebarOpen && !isMobile} 
            onClick={() => navigate(ROUTES.TEAM)}
            active={location.pathname === ROUTES.TEAM}
          />
          <SidebarItem 
            icon={<Video size={20} />} 
            label="Training" 
            collapsed={!isSidebarOpen && !isMobile} 
            onClick={() => navigate(ROUTES.TRAINING)}
            active={location.pathname === ROUTES.TRAINING}
          />
          
          {(isSidebarOpen || isMobile) && (
            <div style={{ margin: '24px 0 12px', paddingLeft: '12px', fontSize: '0.7rem', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Admin Panel</div>
          )}
          
          {profile?.role === ROLES.SUPER_ADMIN && (
            <>
              <SidebarItem 
                icon={<Grid size={20} />} 
                label="Admin Panel" 
                collapsed={!isSidebarOpen && !isMobile} 
                onClick={() => navigate(ROUTES.ADMIN_PANEL)}
                active={location.pathname === ROUTES.ADMIN_PANEL}
              />
              <SidebarItem 
                icon={<ShieldCheck size={20} />} 
                label="Super Admin" 
                collapsed={!isSidebarOpen && !isMobile} 
                onClick={() => navigate(ROUTES.SUPER_ADMIN_CLIENTS)}
                active={location.pathname.startsWith('/super-admin/registration')}
              />
              <SidebarItem 
                icon={<ClipboardList size={20} />} 
                label="Form Builder" 
                collapsed={!isSidebarOpen && !isMobile} 
                onClick={() => {
                  if (!isSidebarOpen && !isMobile) {
                    setIsSidebarOpen(true);
                    setIsFormBuilderOpen(true);
                  } else {
                    setIsFormBuilderOpen(!isFormBuilderOpen);
                  }
                }}
                active={location.pathname.startsWith('/super-admin/form')}
                suffix={(isSidebarOpen || isMobile) && (
                  <div style={{ marginLeft: 'auto', transition: 'transform 0.3s', transform: isFormBuilderOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    <ChevronDown size={14} />
                  </div>
                )}
              />
              {(isSidebarOpen || isMobile) && isFormBuilderOpen && (
                <div style={{ marginLeft: '24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <SidebarItem 
                    icon={<div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: location.pathname === ROUTES.SUPER_ADMIN_REGISTRATION_FORM ? 'var(--primary)' : '#9ca3af' }} />} 
                    label="Registration Form" 
                    collapsed={false} 
                    onClick={() => navigate(ROUTES.SUPER_ADMIN_REGISTRATION_FORM)}
                    active={location.pathname === ROUTES.SUPER_ADMIN_REGISTRATION_FORM}
                    isSubItem
                  />
                  <SidebarItem 
                    icon={<div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: location.pathname === ROUTES.SUPER_ADMIN_TEAM_FORM ? 'var(--primary)' : '#9ca3af' }} />} 
                    label="Team Form" 
                    collapsed={false} 
                    onClick={() => navigate(ROUTES.SUPER_ADMIN_TEAM_FORM)}
                    active={location.pathname === ROUTES.SUPER_ADMIN_TEAM_FORM}
                    isSubItem
                  />
                </div>
              )}
            </>
          )}
        </nav>


        {/* Sidebar Footer / Profile */}
        <div style={{ padding: '16px', borderTop: '1px solid #f3f4f6' }}>
          {(isSidebarOpen || isMobile) ? (
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#f9fafb', 
              borderRadius: '12px',
              marginBottom: '12px',
              overflow: 'hidden'
            }}>
              <div style={{ fontWeight: '600', fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profile?.fullName || 'User'}</div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{profile?.email}</div>
            </div>
          ) : (
            <div style={{ 
              width: '40px', 
              height: '40px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '10px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginBottom: '12px',
              margin: '0 auto'
            }}>
              <UserIcon size={20} color="#6b7280" />
            </div>
          )}
          
          <div style={{ display: 'flex', flexDirection: isSidebarOpen || isMobile ? 'row' : 'column', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <button 
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', padding: '8px' }}
            >
              {resolvedTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={handleLogout}
              style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', padding: '8px' }}
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{ 
        flex: '1 1 0%', 
        display: 'flex', 
        flexDirection: 'column', 
        marginLeft: isMobile ? '0px' : sidebarWidth,
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        maxWidth: `calc(100vw - ${isMobile ? '0px' : sidebarWidth})`,
        overflowX: 'hidden'
      }}>
        {/* Top Header */}
        <header style={{ 
          height: '64px', 
          backgroundColor: '#ffffff', 
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          position: 'sticky',
          top: 0,
          zIndex: 90
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isMobile && (
              <button 
                onClick={toggleMobileMenu}
                style={{ background: 'none', border: 'none', color: '#4b5563', cursor: 'pointer', padding: '8px' }}
              >
                <Menu size={24} />
              </button>
            )}
            <div style={{ display: isMobile ? 'none' : 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: '#6b7280' }}>
              <HomeIcon size={18} />
              <span>/</span>
              <span style={{ color: '#111827', fontWeight: '500' }}>Admin Panel</span>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <Bell size={22} color="#6b7280" style={{ cursor: 'pointer' }} />
            <div style={{ position: 'absolute', top: '0px', right: '0px', width: '9px', height: '9px', backgroundColor: '#ef4444', borderRadius: '50%', border: '2px solid white' }} />
          </div>
        </header>

        {/* Scrollable Content */}
        <main style={{ flex: 1, padding: isMobile ? '20px 16px' : '24px 40px', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
  suffix?: React.ReactNode;
}

const SidebarItem: React.FC<SidebarItemProps & { isSubItem?: boolean }> = ({ icon, label, active, collapsed, onClick, isSubItem, suffix }) => (
  <div 
    onClick={onClick}
    title={collapsed ? label : undefined}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: collapsed ? 'center' : 'flex-start',
      padding: isSubItem ? '8px 12px' : '12px',
      borderRadius: '12px',
      marginBottom: '4px',
      cursor: 'pointer',
      backgroundColor: active ? 'var(--primary)' : 'transparent',
      color: active ? '#ffffff' : '#4b5563',
      transition: 'all 0.2s ease',
      position: 'relative'
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: isSubItem ? '8px' : '12px', width: '100%' }}>
      <span style={{ display: 'flex', color: active ? 'white' : '#9ca3af' }}>{icon}</span>
      {!collapsed && (
        <span style={{ fontSize: isSubItem ? '0.8rem' : '0.875rem', fontWeight: active ? '600' : '500', whiteSpace: 'nowrap' }}>{label}</span>
      )}
      {!collapsed && suffix}
    </div>
  </div>
);
