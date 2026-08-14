import React, { useState, useRef } from 'react';

interface PageOneProps {
  onNext: () => void;
}

const PageOne: React.FC<PageOneProps> = ({ onNext }) => {
  const [noPos, setNoPos] = useState({ top: 0, left: 0 });
  const [moved, setMoved] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  const moveNoButton = () => {
    if (pageRef.current) {
      const page = pageRef.current.getBoundingClientRect();
      const btnWidth = 140;
      const btnHeight = 50;
      const maxX = page.width - btnWidth;
      const maxY = page.height - btnHeight;
      const newX = Math.random() * maxX;
      const newY = Math.random() * maxY;
      setNoPos({ top: newY, left: newX });
      setMoved(true);
    }
  };

  return (
    <div style={styles.page} ref={pageRef}>
      <div style={styles.heartsBackground}>
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} style={{ ...styles.floatingHeart, animationDelay: `${i * 0.5}s`, left: `${Math.random() * 100}%` }}>💕</span>
        ))}
      </div>
      <div style={styles.card}>
        <div style={styles.emoji}>💖</div>
        <h1 style={styles.question}>Do you wish to give me a chance?</h1>
        <p style={styles.subtitle}>I've been meaning to ask you this...</p>
        <div style={styles.buttonContainer}>
          <button style={styles.yesButton} onClick={onNext}>
            Yes! 💝
          </button>
        </div>
      </div>
      <button
        style={{
          ...styles.noButton,
          ...(moved
            ? { position: 'absolute', top: noPos.top, left: noPos.left, transition: 'all 0.3s ease', zIndex: 100 }
            : { position: 'absolute', bottom: '8%', left: '50%', transform: 'translateX(50%)', zIndex: 100 }),
        }}
        onMouseEnter={moveNoButton}
        onTouchStart={moveNoButton}
        onClick={moveNoButton}
      >
        No 😢
      </button>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #ff9a9e 100%)',
    position: 'relative',
    overflow: 'hidden',
    padding: '1rem',
  },
  heartsBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  floatingHeart: {
    position: 'absolute',
    fontSize: '1.5rem',
    animation: 'floatUp 6s ease-in infinite',
    bottom: '-20px',
  },
  card: {
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '24px',
    padding: '3rem 2rem',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    maxWidth: '450px',
    width: '100%',
    position: 'relative',
    zIndex: 1,
  },
  emoji: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  question: {
    fontSize: '1.8rem',
    color: '#e74c7d',
    fontFamily: '"Georgia", serif',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: '#999',
    fontSize: '1rem',
    marginBottom: '2rem',
  },
  buttonContainer: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '1rem',
  },
  yesButton: {
    padding: '14px 40px',
    fontSize: '1.2rem',
    background: 'linear-gradient(135deg, #e74c7d, #ff6b9d)',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold',
    boxShadow: '0 4px 15px rgba(231,76,125,0.4)',
  },
  noButton: {
    padding: '14px 40px',
    fontSize: '1.2rem',
    background: '#eee',
    color: '#999',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default PageOne;