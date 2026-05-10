import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '@context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div style={{
      display: 'inline-flex',
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
      padding: '4px',
      borderRadius: '999px',
      gap: '4px',
      border: '1px solid var(--border)',
      backdropFilter: 'blur(8px)'
    }}>
      <ToggleButton 
        active={theme === 'light'} 
        onClick={() => setTheme('light')} 
        icon={<Sun size={16} />} 
      />
      <ToggleButton 
        active={theme === 'dark'} 
        onClick={() => setTheme('dark')} 
        icon={<Moon size={16} />} 
      />
      <ToggleButton 
        active={theme === 'system'} 
        onClick={() => setTheme('system')} 
        icon={<Laptop size={16} />} 
      />
    </div>
  );
};

const ToggleButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode }> = ({
  active, onClick, icon
}) => (
  <button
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
