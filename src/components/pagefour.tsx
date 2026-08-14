import React, { useState, useEffect } from 'react';

const levels = [
  { name: 'a small stone', emoji: '🪨', bg: 'linear-gradient(135deg, #d4c5a9, #b8a88a, #8b7355)', particle: '🪨', yesText: 'Yes, this much', noText: 'No, more!' },
  { name: 'a mountain', emoji: '🏔️', bg: 'linear-gradient(135deg, #1a4a1a, #2d5016, #4a7c28)', particle: '🌿', yesText: 'This is big enough', noText: 'Still not enough!' },
  { name: 'a sea', emoji: '🌊', bg: 'linear-gradient(135deg, #001f3f, #0a3d6b, #1565c0)', particle: '💧', yesText: 'Deep as the sea', noText: 'Even deeper!' },
  { name: 'the earth', emoji: '🌍', bg: 'linear-gradient(135deg, #002233, #004d40, #00695c)', particle: '🌱', yesText: 'The whole earth?!', noText: 'Beyond the earth!' },
  { name: 'the solar system', emoji: '☀️', bg: 'linear-gradient(135deg, #1a0533, #4a148c, #ff6f00)', particle: '⭐', yesText: 'That\'s massive!', noText: 'Even bigger!' },
  { name: 'the universe', emoji: '🌌', bg: 'linear-gradient(135deg, #050510, #0d0221, #2d1b69)', particle: '✨', yesText: 'The universe?!', noText: 'Not enough!' },
  { name: 'a galaxy', emoji: '🌠', bg: 'linear-gradient(135deg, #000000, #05050f, #1a0533)', particle: '💫', yesText: 'A whole galaxy!', noText: 'Even more!' },
];

const PageFour: React.FC = () => {
  const [showLoveFlow, setShowLoveFlow] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [reachedEnd, setReachedEnd] = useState(false);
  const [animPhase, setAnimPhase] = useState<'zoomIn' | 'showing' | 'zoomOut'>('zoomIn');

  useEffect(() => {
    if (showLoveFlow && !reachedEnd) {
      setAnimPhase('zoomIn');
      const t = setTimeout(() => setAnimPhase('showing'), 600);
      return () => clearTimeout(t);
    }
  }, [showLoveFlow, currentLevel, reachedEnd]);

  const handleAnswer = () => {
    setAnimPhase('zoomOut');
    setTimeout(() => {
      if (currentLevel < levels.length - 1) {
        setCurrentLevel(currentLevel + 1);
        setAnimPhase('zoomIn');
      } else {
        setReachedEnd(true);
      }
    }, 600);
  };

  const getZoomStyle = (): React.CSSProperties => {
    if (animPhase === 'zoomIn') {
      return { transform: 'scale(0.3)', opacity: 0, transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' };
    }
    if (animPhase === 'showing') {
      return { transform: 'scale(1)', opacity: 1, transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' };
    }
    return { transform: 'scale(3)', opacity: 0, transition: 'all 0.6s ease-in' };
  };

  if (!showLoveFlow) {
    return (
      <div style={styles.page}>
        <style>{animationCSS}</style>
        <div style={styles.heartsBackground}>
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} style={{ ...styles.floatingHeart, animationDelay: `${i * 0.4}s`, left: `${Math.random() * 100}%` }}>
              {['💖', '💕', '❤️', '💗', '✨'][i % 5]}
            </span>
          ))}
        </div>
        <div style={styles.card}>
          <div style={styles.emoji}>💝</div>
          <h1 style={styles.title}>Thank You, My Everything!</h1>
          <div style={styles.messageBox}>
            <p style={styles.message}>You just made my heart skip a beat! 💓</p>
            <p style={styles.message}>I can't wait to spend that special day with you. Every moment with you is a gift, and I promise to make our time together unforgettable.</p>
            <p style={styles.message}>You are the most beautiful thing that ever happened to me. 🌹</p>
          </div>
          <div style={styles.signature}>
            Forever yours,<br />
            <span style={styles.signatureName}>❤️ Your Person ❤️</span>
          </div>
          <button style={styles.sideButton} onClick={() => setShowLoveFlow(true)}>
            Wanna know how much I like and care for you? 💕
          </button>
        </div>
      </div>
    );
  }

  if (!reachedEnd) {
    return (
      <div style={{ ...styles.fullPage, background: levels[currentLevel].bg }}>
        <style>{animationCSS}</style>
        <div style={styles.particlesContainer}>
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} style={{
              ...styles.particle,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
              fontSize: `${1 + Math.random() * 1.5}rem`,
            }}>{levels[currentLevel].particle}</span>
          ))}
        </div>
        <div style={{ ...styles.zoomContent, ...getZoomStyle() }}>
          <div style={styles.levelEmojiLarge}>{levels[currentLevel].emoji}</div>
          <h1 style={styles.fullPageQuestion}>Do you think only this much?</h1>
          <p style={styles.fullPageLevel}>{levels[currentLevel].name}</p>
          <div style={styles.yesNoRow}>
            <button style={styles.yesBtn} onClick={handleAnswer}>
              {levels[currentLevel].yesText}
            </button>
            <button style={styles.noBtn} onClick={handleAnswer}>
              {levels[currentLevel].noText}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.finalPage}>
      <style>{animationCSS}</style>
      <div style={styles.starsBackground}>
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} style={{
            ...styles.star,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}>✦</span>
        ))}
      </div>
      <div style={styles.shootingStar}></div>
      <div style={styles.shootingStar2}></div>
      <div style={styles.finalContent}>
        <div style={styles.finalEmoji}>♾️</div>
        <h1 style={styles.finalTitle}>Beyond Everything</h1>
        <p style={styles.finalText}>
          There is no more measurement after this to tell how much I like and care for you.
        </p>
        <p style={styles.finalTextSmall}>
          Beyond a stone... beyond a mountain... beyond the sea... beyond the earth... beyond the solar system... beyond the universe... beyond every galaxy...
        </p>
        <p style={styles.finalTextBold}>
          It's infinite. It's unmeasurable. It's forever. 💖
        </p>
      </div>
    </div>
  );
};

const animationCSS = `
  @keyframes floatUp {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes particleRise {
    0% { transform: translateY(100vh) rotate(0deg) scale(0.5); opacity: 0; }
    20% { opacity: 0.8; }
    80% { opacity: 0.6; }
    100% { transform: translateY(-20vh) rotate(360deg) scale(1.2); opacity: 0; }
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0.2; transform: scale(0.8); }
    50% { opacity: 1; transform: scale(1.3); }
  }
  @keyframes shootAcross {
    0% { transform: translateX(-100px) translateY(50px) rotate(-35deg); opacity: 0; }
    10% { opacity: 1; }
    30% { opacity: 0.8; }
    100% { transform: translateX(100vw) translateY(-50px) rotate(-35deg); opacity: 0; }
  }
  @keyframes glowPulse {
    0%, 100% { text-shadow: 0 0 20px rgba(255,255,255,0.3); }
    50% { text-shadow: 0 0 50px rgba(255,255,255,0.8), 0 0 80px rgba(231,76,125,0.5); }
  }
  @keyframes fadeInUp {
    0% { transform: translateY(20px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
`;

const styles: Record<string, React.CSSProperties> = {
  page: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 50%, #ffecd2 100%)', position: 'relative', overflow: 'hidden', padding: '1rem' },
  heartsBackground: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' },
  floatingHeart: { position: 'absolute', fontSize: '1.8rem', animation: 'floatUp 5s ease-in infinite', bottom: '-30px' },
  card: { background: 'rgba(255,255,255,0.95)', borderRadius: '24px', padding: '2rem 1.5rem', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', maxWidth: '480px', width: '100%', position: 'relative', zIndex: 1, maxHeight: '85vh', overflowY: 'auto' },
  emoji: { fontSize: '4rem', marginBottom: '1rem' },
  title: { fontSize: '2rem', color: '#e74c7d', fontFamily: '"Georgia", serif', marginBottom: '1.5rem' },
  messageBox: { background: '#fff5f7', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem', border: '1px solid #fde2e8' },
  message: { fontSize: '1.05rem', color: '#555', lineHeight: 1.7, margin: '0.8rem 0' },
  signature: { fontSize: '1.1rem', color: '#999', fontStyle: 'italic', marginTop: '1rem' },
  signatureName: { fontSize: '1.3rem', color: '#e74c7d', fontWeight: 'bold', fontStyle: 'normal' },
  sideButton: { marginTop: '2rem', padding: '12px 24px', fontSize: '1rem', background: 'linear-gradient(135deg, #ff6b9d, #e74c7d)', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(231,76,125,0.3)' },
  fullPage: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' },
  particlesContainer: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' },
  particle: { position: 'absolute', bottom: '-50px', animation: 'particleRise 6s ease-in-out infinite', opacity: 0.6 },
  zoomContent: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem', position: 'relative', zIndex: 1 },
  levelEmojiLarge: { fontSize: '8rem', marginBottom: '2rem' },
  fullPageQuestion: { fontSize: '2.2rem', color: '#fff', fontFamily: '"Georgia", serif', marginBottom: '1rem', textShadow: '0 3px 15px rgba(0,0,0,0.6)' },
  fullPageLevel: { fontSize: '1.6rem', color: 'rgba(255,255,255,0.9)', fontWeight: 'bold', marginBottom: '2.5rem', textTransform: 'uppercase', letterSpacing: '3px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' },
  yesNoRow: { display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' },
  yesBtn: { padding: '14px 28px', fontSize: '1.05rem', background: 'rgba(255,255,255,0.95)', color: '#e74c7d', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 6px 25px rgba(0,0,0,0.25)' },
  noBtn: { padding: '14px 28px', fontSize: '1.05rem', background: 'linear-gradient(135deg, #e74c7d, #ff6b9d)', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 6px 25px rgba(231,76,125,0.4)' },
  finalPage: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #000000, #05050f, #0a0015, #1a0533)', position: 'relative', overflow: 'hidden' },
  starsBackground: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' },
  star: { position: 'absolute', color: '#fff', fontSize: '3px', animation: 'twinkle 3s ease-in-out infinite' },
  shootingStar: { position: 'absolute', top: '25%', left: '0', width: '100px', height: '2px', background: 'linear-gradient(90deg, transparent, #fff, transparent)', animation: 'shootAcross 5s linear infinite', opacity: 0.6 },
  shootingStar2: { position: 'absolute', top: '60%', left: '0', width: '60px', height: '1.5px', background: 'linear-gradient(90deg, transparent, #fff, transparent)', animation: 'shootAcross 8s linear infinite 3s', opacity: 0.4 },
  finalContent: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem', position: 'relative', zIndex: 1, animation: 'fadeInUp 1.2s ease-out forwards' },
  finalEmoji: { fontSize: '6rem', marginBottom: '1.5rem', animation: 'glowPulse 3s ease-in-out infinite' },
  finalTitle: { fontSize: '2.5rem', color: '#fff', fontFamily: '"Georgia", serif', marginBottom: '2rem', animation: 'glowPulse 3s ease-in-out infinite' },
  finalText: { fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.8, marginBottom: '1.5rem', maxWidth: '450px' },
  finalTextSmall: { fontSize: '1rem', color: 'rgba(255,255,255,0.55)', lineHeight: 2.2, marginBottom: '1.5rem', maxWidth: '400px', fontStyle: 'italic' },
  finalTextBold: { fontSize: '1.5rem', color: '#fff', fontWeight: 'bold', fontFamily: '"Georgia", serif', animation: 'glowPulse 2s ease-in-out infinite' },
};

export default PageFour;