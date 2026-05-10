import React from 'react';
import { APP_NAME } from '@constants/index';
import { ThemeToggle } from '@components/common/ThemeToggle';

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="auth-container" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069")',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      {/* Theme Toggle Top Right */}
      <div style={{ position: 'absolute', top: '24px', right: '24px', zIndex: 100 }}>
        <ThemeToggle />
      </div>

      {/* Overlay for better readability */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)'
      }} />

      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '480px',
        padding: '48px',
        position: 'relative',
        zIndex: 10,
        animation: 'fadeIn 0.5s ease-out',
        backgroundColor: 'var(--bg-card)',
        color: 'var(--text-main)',
        borderRadius: '24px',
        border: '1px solid var(--border)'
      }}>

        {children}
      </div>

      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
