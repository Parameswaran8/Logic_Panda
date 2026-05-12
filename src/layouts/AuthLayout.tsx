import React from 'react';
import { ThemeToggle } from '@components/common/ThemeToggle';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AuthLayoutProps {
  children: React.ReactNode;
  showThemeToggle?: boolean;
  showBackButton?: boolean;
  isFullPage?: boolean;
  headerContent?: React.ReactNode;
  backButtonLabel?: string;
  onBackClick?: () => void;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ 
  children, 
  showThemeToggle = true, 
  showBackButton = true,
  isFullPage = false,
  headerContent,
  backButtonLabel = "Back",
  onBackClick
}) => {
  const navigate = useNavigate();

  return (
    <div className="auth-container" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: isFullPage ? 0 : '20px',
      backgroundColor: '#fcfdfa',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      {/* SaaS Background Elements - Matching Image Reference */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        {/* Soft Ambient Blobs - Top Left & Bottom Right */}
        <div style={{ position: 'absolute', top: '-15%', left: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(132, 204, 22, 0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '-20%', right: '-15%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(132, 204, 22, 0.06) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        
        {/* Specific Corner Grid Dots (Top Right) */}
        <div style={{ position: 'absolute', top: '40px', right: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 6px)', gap: '12px', opacity: 0.15 }}>
          {[...Array(9)].map((_, i) => <div key={i} style={{ width: '6px', height: '6px', backgroundColor: '#65a30d', borderRadius: '50%' }} />)}
        </div>

        {/* Specific Corner Grid Dots (Bottom Left) */}
        <div style={{ position: 'absolute', bottom: '40px', left: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 6px)', gap: '12px', opacity: 0.15 }}>
          {[...Array(9)].map((_, i) => <div key={i} style={{ width: '6px', height: '6px', backgroundColor: '#65a30d', borderRadius: '50%' }} />)}
        </div>

        {/* Floating Geometric Particles */}
        <div style={{ position: 'absolute', top: '25%', left: '20%', width: '12px', height: '12px', border: '2px solid rgba(101, 163, 13, 0.15)', borderRadius: '3px', transform: 'rotate(45deg)' }} />
        <div style={{ position: 'absolute', top: '15%', left: '45%', width: '8px', height: '8px', backgroundColor: 'rgba(101, 163, 13, 0.2)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '35%', right: '25%', width: '10px', height: '10px', border: '2px solid rgba(101, 163, 13, 0.1)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '30%', right: '40%', width: '12px', height: '12px', border: '2px solid rgba(101, 163, 13, 0.15)', borderRadius: '2px', transform: 'rotate(15deg)' }} />
        
        {/* Subtle triangles */}
        <div style={{ position: 'absolute', top: '45%', left: '30%', width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '10px solid rgba(101, 163, 13, 0.1)', transform: 'rotate(-20deg)' }} />
        <div style={{ position: 'absolute', bottom: '45%', right: '35%', width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderBottom: '9px solid rgba(101, 163, 13, 0.15)', transform: 'rotate(140deg)' }} />
      </div>

      {/* Consistent Header Header */}
      <nav className="auth-header" style={{ 
        padding: '12px 40px', 
        backgroundColor: 'rgba(255, 255, 255, 0.7)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(241, 245, 249, 0.5)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        position: 'absolute', 
        top: 0, 
        left: 0,
        right: 0,
        zIndex: 100 
      }}>
        <div 
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          <div style={{ padding: '6px', backgroundColor: '#f4f8ec', borderRadius: '8px', color: '#749232' }}>
             <CheckCircle2 size={18} strokeWidth={2.5} />
          </div>
          <div className="text-lg md:text-2xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">Logic Panda</div>
        </div>

        <div className="header-center" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          {headerContent}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '20px' }}>
          {showThemeToggle && <ThemeToggle />}
        </div>
      </nav>

      {/* Mobile Header Content Area */}
      {headerContent && (
        <div className="mobile-header-content">
          {headerContent}
        </div>
      )}

      {/* Back Button (Optional, if needed elsewhere) */}
      {showBackButton && (
        <button 
          onClick={onBackClick || (() => navigate('/'))}
          style={{
            position: 'absolute',
            top: '92px',
            left: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer',
            padding: '8px 12px',
            borderRadius: '10px',
            transition: 'all 0.2s ease',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: '700',
            fontSize: '0.875rem',
            zIndex: 50
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#f1f5f9';
            e.currentTarget.style.color = '#0f172a';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#64748b';
          }}
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
          {backButtonLabel}
        </button>
      )}

      {isFullPage ? (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
          {children}
        </div>
      ) : (
        <div 
          className="auth-card"
          style={{
            width: '100%',
            maxWidth: '460px',
            padding: '48px',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(16px)',
            borderRadius: '32px',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.03)',
            position: 'relative',
            animation: 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {children}
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 640px) {
          .auth-card {
            padding: 24px !important;
            margin: 16px;
            border-radius: 24px !important;
          }
          .auth-header {
            padding: 12px 16px !important;
          }
        }
        @media (max-width: 800px) {
          .header-center {
            display: none !important;
          }
          .mobile-header-content {
            display: flex;
            justify-content: center;
            align-items: center;
            position: absolute;
            top: 72px;
            left: 0;
            right: 0;
            z-index: 90;
            padding: 10px;
            animation: fadeIn 0.4s ease-out;
          }
        }
        @media (min-width: 801px) {
          .mobile-header-content {
            display: none !important;
          }
        }
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0px 1000px white inset !important;
          -webkit-text-fill-color: #374151 !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>
    </div>
  );
};
