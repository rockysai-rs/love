import React from 'react';

interface ConfirmationModalProps {
  date: string;
  activity: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ date, activity, message, onConfirm, onCancel }) => {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.emoji}>📋💕</div>
        <h2 style={styles.title}>Your Responses</h2>
        <div style={styles.dataSection}>
          <div style={styles.dataRow}>
            <span style={styles.label}>📅 Date:</span>
            <span style={styles.value}>{date}</span>
          </div>
          <div style={styles.dataRow}>
            <span style={styles.label}>🎯 Activity:</span>
            <span style={styles.value}>{activity}</span>
          </div>
          {message && (
            <div style={styles.dataRow}>
              <span style={styles.label}>💬 Message:</span>
              <span style={styles.value}>{message}</span>
            </div>
          )}
        </div>
        <p style={styles.confirmText}>Send these answers? 💌</p>
        <div style={styles.buttonRow}>
          <button style={styles.cancelBtn} onClick={onCancel}>Go Back</button>
          <button style={styles.confirmBtn} onClick={onConfirm}>Yes, Send! 💝</button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { background: '#fff', borderRadius: '24px', padding: '2.5rem 2rem', maxWidth: '420px', width: '100%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  emoji: { fontSize: '2.5rem', marginBottom: '0.5rem' },
  title: { fontSize: '1.5rem', color: '#e74c7d', marginBottom: '1.5rem', fontFamily: '"Georgia", serif' },
  dataSection: { background: '#fff5f7', borderRadius: '12px', padding: '1.2rem', marginBottom: '1.5rem', textAlign: 'left' },
  dataRow: { marginBottom: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' },
  label: { fontWeight: 'bold', color: '#e74c7d', fontSize: '0.9rem' },
  value: { color: '#555', fontSize: '1rem' },
  confirmText: { color: '#888', marginBottom: '1.5rem' },
  buttonRow: { display: 'flex', gap: '1rem', justifyContent: 'center' },
  cancelBtn: { padding: '12px 24px', fontSize: '1rem', background: '#eee', color: '#666', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold' },
  confirmBtn: { padding: '12px 24px', fontSize: '1rem', background: 'linear-gradient(135deg, #e74c7d, #ff6b9d)', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(231,76,125,0.4)' },
};

export default ConfirmationModal;