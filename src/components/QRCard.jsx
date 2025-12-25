import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { motion } from 'framer-motion';

const QRCard = ({ url = "https://example.com" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass-card"
      style={{
        padding: '3rem',
        borderRadius: '24px',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        maxWidth: '340px',
        width: '100%'
      }}
    >
      <div
        style={{
          padding: '1rem',
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}
      >
        <img
          src="/qr-code.jpg"
          alt="Payment QR Code"
          style={{
            width: '100%',
            maxWidth: '280px',
            height: 'auto',
            display: 'block',
            borderRadius: '12px'
          }}
        />
      </div>

      <div style={{ textAlign: 'center' }}>
        <h2 style={{
          color: '#fff',
          margin: '0 0 0.5rem 0',
          fontSize: '1.5rem',
          fontWeight: '600',
          fontFamily: '"Inter", sans-serif',
          letterSpacing: '-0.02em'
        }}>
          Send to GENTARO
        </h2>
        <p style={{
          color: 'rgba(255, 255, 255, 0.6)',
          margin: 0,
          fontSize: '0.9rem',
          fontFamily: '"Inter", sans-serif'
        }}>
          Only can use TNG Wallet
        </p>
      </div>
    </motion.div >
  );
};

export default QRCard;
