import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'error' | 'success' | 'info';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'error', onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: '#f0fdf4',
          border: '#bbf7d0',
          color: '#15803d',
          icon: <CheckCircle size={18} />
        };
      case 'info':
        return {
          bg: '#eff6ff',
          border: '#bfdbfe',
          color: '#1d4ed8',
          icon: <Info size={18} />
        };
      default:
        return {
          bg: '#fef2f2',
          border: '#fee2e2',
          color: '#dc2626',
          icon: <AlertCircle size={18} />
        };
    }
  };

  const styles = getStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, x: 20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      style={{
        position: 'fixed',
        top: '80px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        backgroundColor: styles.bg,
        border: `1px solid ${styles.border}`,
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        minWidth: '300px',
        maxWidth: '450px'
      }}
    >
      <div style={{ color: styles.color, display: 'flex', flexShrink: 0 }}>
        {styles.icon}
      </div>
      <div style={{ 
        flex: 1, 
        fontSize: '0.875rem', 
        fontWeight: '600', 
        color: styles.color,
        lineHeight: 1.4
      }}>
        {message}
      </div>
      <button 
        onClick={onClose}
        style={{ 
          background: 'none', 
          border: 'none', 
          color: styles.color, 
          cursor: 'pointer',
          padding: '4px',
          display: 'flex',
          opacity: 0.7
        }}
      >
        <X size={16} />
      </button>
    </motion.div>
  );
};
