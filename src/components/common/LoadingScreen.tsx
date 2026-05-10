import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        overflow: 'hidden'
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.1, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px'
        }}
      >
        <div style={{ position: 'relative' }}>
          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{
              position: 'absolute',
              inset: '-20px',
              border: '2px dashed rgba(153, 193, 42, 0.2)',
              borderRadius: '50%'
            }}
          />
          
          <motion.div
            style={{
              width: '140px',
              height: '140px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2
            }}
          >
            <motion.img 
              src="/logo.png" 
              alt="Logic Panda" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
                mixBlendMode: 'multiply',
                filter: 'contrast(1.1) brightness(1.02)'
              }}
            />
          </motion.div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ overflow: 'hidden' }}>
            <motion.h1
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: "circOut" }}
              style={{
                fontSize: '2rem',
                fontWeight: '900',
                color: '#0f172a',
                margin: 0,
                letterSpacing: '-0.04em',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              LOGIC <span style={{ color: '#99c12a' }}>PANDA</span>
            </motion.h1>
          </div>
          
          <div style={{ 
            width: '180px', 
            height: '6px', 
            backgroundColor: '#f1f5f9', 
            borderRadius: '10px', 
            overflow: 'hidden', 
            position: 'relative',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)'
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ 
                duration: 1.5, 
                ease: "easeInOut" 
              }}
              style={{
                position: 'absolute',
                left: 0,
                height: '100%',
                background: 'linear-gradient(90deg, #99c12a, #b4d360)',
                borderRadius: '10px',
                boxShadow: '0 0 10px rgba(153, 193, 42, 0.5)'
              }}
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '60px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <p style={{
          fontSize: '0.85rem',
          fontWeight: '700',
          color: '#64748b',
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          margin: 0
        }}>
          Powering Your Logic
        </p>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#94a3b8' }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};


