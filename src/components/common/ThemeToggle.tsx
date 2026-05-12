import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '@context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <div 
      className="theme-toggle-container"
      style={{
        display: 'inline-flex',
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        padding: '4px',
        borderRadius: '999px',
        gap: '4px',
        border: '1px solid var(--border)',
        backdropFilter: 'blur(8px)',
        position: 'relative'
      }}
    >
      <style>{`
        @media (max-width: 768px) {
          .theme-toggle-container {
            padding: 0 !important;
            border: none !important;
            background: none !important;
            backdrop-filter: none !important;
          }
          .theme-toggle-btn {
            display: none !important;
          }
          .theme-toggle-btn.active {
            display: flex !important;
            width: 36px !important;
            height: 36px !important;
            background-color: var(--glass-bg) !important;
            border: 1px solid var(--border) !important;
            color: var(--primary) !important;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05) !important;
          }
        }
      `}</style>
      <ToggleButton 
        className={`theme-toggle-btn ${theme === 'light' ? 'active' : ''}`}
        active={theme === 'light'} 
        onClick={() => {
          if (window.innerWidth <= 768) cycleTheme();
          else setTheme('light');
        }} 
        icon={<Sun size={18} />} 
      />
      <ToggleButton 
        className={`theme-toggle-btn ${theme === 'dark' ? 'active' : ''}`}
        active={theme === 'dark'} 
        onClick={() => {
          if (window.innerWidth <= 768) cycleTheme();
          else setTheme('dark');
        }} 
        icon={<Moon size={18} />} 
      />
      <ToggleButton 
        className={`theme-toggle-btn ${theme === 'system' ? 'active' : ''}`}
        active={theme === 'system'} 
        onClick={() => {
          if (window.innerWidth <= 768) cycleTheme();
          else setTheme('system');
        }} 
        icon={<Laptop size={18} />} 
      />
    </div>
  );
};

const ToggleButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; className?: string }> = ({
  active, onClick, icon, className
}) => (
  <button
    className={className}
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: active ? 'var(--primary)' : 'transparent',
      color: active ? 'white' : 'var(--text-muted)',
      transition: 'all 0.2s ease',
      boxShadow: active ? '0 2px 8px rgba(107, 142, 35, 0.4)' : 'none'
    }}
  >
    {icon}
  </button>
);
