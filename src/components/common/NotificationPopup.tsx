import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, XCircle, CheckCircle, Info } from 'lucide-react';

export type NotificationType = 'success' | 'danger' | 'warning' | 'info';

interface NotificationPopupProps {
  isOpen: boolean;
  message: string;
  type?: NotificationType;
  onClose: () => void;
  title?: string;
  duration?: number;
}

export const NotificationPopup: React.FC<NotificationPopupProps> = ({ 
  isOpen, 
  message, 
  type = 'info', 
  onClose,
  title,
  duration = 5000
}) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, duration]);

  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          icon: <CheckCircle size={20} />,
          borderColor: '#10b981',
          iconColor: '#059669',
          defaultTitle: 'Success'
        };
      case 'danger':
        return {
          icon: <XCircle size={20} />,
          borderColor: '#ef4444',
          iconColor: '#dc2626',
          defaultTitle: 'Error'
        };
      case 'warning':
        return {
          icon: <AlertTriangle size={20} />,
          borderColor: '#f59e0b',
          iconColor: '#d97706',
          defaultTitle: 'Warning'
        };
      default:
        return {
          icon: <Info size={20} />,
          borderColor: '#3b82f6',
          iconColor: '#2563eb',
          defaultTitle: 'Information'
        };
    }
  };

  const styles = getStyles();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
          style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            zIndex: 99999,
            width: '380px',
            maxWidth: 'calc(100vw - 48px)',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderRadius: '18px',
            padding: '16px 20px',
            boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1), 0 8px 15px -6px rgba(0, 0, 0, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            borderLeft: `5px solid ${styles.borderColor}`,
            display: 'flex',
            gap: '14px',
            alignItems: 'flex-start'
          }}
        >
          <div style={{ 
            color: styles.iconColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px'
          }}>
            {styles.icon}
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={{ 
              fontSize: '15px', 
              fontWeight: '700', 
              color: '#111827', 
              marginBottom: '2px',
              fontFamily: "'Plus Jakarta Sans', sans-serif" 
            }}>
              {title || styles.defaultTitle}
            </h3>
            <p style={{ 
              fontSize: '13px', 
              color: '#4b5563', 
              lineHeight: 1.5,
              fontWeight: '500'
            }}>
              {message}
            </p>
          </div>

          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              marginTop: '-4px',
              marginRight: '-4px'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = '#111827'}
            onMouseOut={(e) => e.currentTarget.style.color = '#9ca3af'}
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

