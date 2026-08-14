import React, { useState } from 'react';

interface PageThreeProps {
  onNext: (activity: string, message: string) => void;
}

const activities = [
  '🌅 Sunset walk on the beach',
  '🍳 Cook together',
  '🎬 Movie date',
  '☕ Karupatty coffee date',
  '🍜 Korean bun story',
  '🚌 Bus travel',
  '🛍️ Shopping date',
  '💍 Life long',
];

const PageThree: React.FC<PageThreeProps> = ({ onNext }) => {
  const [selected, setSelected] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!selected) {
      alert('Please pick at least one activity! 💕');
      return;
    }
    onNext(selected, message);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.emoji}>🥰</div>
        <h1 style={styles.question}>What would you love to do together?</h1>
        <p style={styles.subtitle}>Pick your favorite activity for our date</p>
        <div style={styles.optionsGrid}>
          {activities.map((activity) => (
            <button
              key={activity}
              style={{
                ...styles.optionButton,
                ...(selected === activity ? styles.optionSelected : {}),
              }}
              onClick={() => setSelected(activity)}
            >
              {activity}
            </button>
          ))}
        </div>
        <div style={styles.messageSection}>
          <label style={styles.messageLabel}>Want to say something to me? 💬</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write something sweet here..."
            style={styles.textarea}
            rows={4}
          />
        </div>
        <button style={styles.submitButton} onClick={handleSubmit}>
          Send My Answers 💌
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', padding: '1rem', overflow: 'hidden' },
  card: { background: 'rgba(255,255,255,0.95)', borderRadius: '24px', padding: '2rem 1.5rem', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', maxWidth: '500px', width: '100%', maxHeight: '85vh', overflowY: 'auto' },
  emoji: { fontSize: '3.5rem', marginBottom: '0.5rem' },
  question: { fontSize: '1.5rem', color: '#e74c7d', fontFamily: '"Georgia", serif', marginBottom: '0.5rem' },
  subtitle: { color: '#888', fontSize: '0.95rem', marginBottom: '1.5rem' },
  optionsGrid: { display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center', marginBottom: '2rem' },
  optionButton: { padding: '10px 16px', fontSize: '0.9rem', background: '#fff', border: '2px solid #f0d0dc', borderRadius: '20px', cursor: 'pointer', transition: 'all 0.2s', color: '#555' },
  optionSelected: { background: 'linear-gradient(135deg, #e74c7d, #ff6b9d)', color: '#fff', borderColor: '#e74c7d', fontWeight: 'bold' },
  messageSection: { textAlign: 'left', marginBottom: '1.5rem' },
  messageLabel: { display: 'block', fontSize: '1rem', color: '#e74c7d', fontWeight: 'bold', marginBottom: '0.5rem' },
  textarea: { width: '100%', padding: '12px 16px', fontSize: '1rem', border: '2px solid #f0d0dc', borderRadius: '12px', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' },
  submitButton: { padding: '14px 40px', fontSize: '1.1rem', background: 'linear-gradient(135deg, #e74c7d, #ff6b9d)', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(231,76,125,0.4)' },
};

export default PageThree;