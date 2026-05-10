import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MainLoaderProps {
  isLoading: boolean;
  title?: string;
  subtitle?: string;
}

export const MainLoader: React.FC<MainLoaderProps> = ({ 
  isLoading, 
  title = 'Loading...', 
  subtitle = 'Please wait' 
}) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            borderRadius: '20px',
            padding: '14px 20px',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
          }}
        >
          <div style={{
            width: '28px',
            height: '28px',
            border: '3px solid #dbeafe',
            borderTop: '3px solid #2563eb',
            borderRadius: '50%',
            animation: 'spinLoader 0.8s linear infinite',
            flexShrink: 0,
          }} />
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ 
              fontSize: '14px', 
              fontWeight: '700', 
              color: '#1f2937', 
              lineHeight: 1.2,
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}>
              {title}
            </div>
            <div style={{ 
              fontSize: '11px', 
              color: '#6b7280',
              fontWeight: '500'
            }}>
              {subtitle}
            </div>
          </div>

          <style>{`
            @keyframes spinLoader {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
