import React, { useState } from 'react';

interface PageTwoProps {
  onNext: (date: string) => void;
}

const PageTwo: React.FC<PageTwoProps> = ({ onNext }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleSubmit = () => {
    if (!selectedDate) {
      alert('Please pick a date for our special day! 💕');
      return;
    }
    onNext(selectedDate);
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const selectDay = (day: number) => {
    const y = currentMonth.getFullYear();
    const m = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    setSelectedDate(`${y}-${m}-${d}`);
  };

  const isSelected = (day: number) => {
    const y = currentMonth.getFullYear();
    const m = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return selectedDate === `${y}-${m}-${d}`;
  };

  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.emoji}>📅💕</div>
        <h1 style={styles.question}>When should we have our date?</h1>
        <p style={styles.subtitle}>Pick a day that works for you, and I'll make it magical ✨</p>

        <div style={styles.calendar}>
          <div style={styles.calendarHeader}>
            <button style={styles.navBtn} onClick={prevMonth}>‹</button>
            <span style={styles.monthTitle}>{monthName}</span>
            <button style={styles.navBtn} onClick={nextMonth}>›</button>
          </div>
          <div style={styles.weekdaysRow}>
            {weekdays.map((w) => (
              <span key={w} style={styles.weekday}>{w}</span>
            ))}
          </div>
          <div style={styles.daysGrid}>
            {Array.from({ length: firstDay }).map((_, i) => (
              <span key={`empty-${i}`} style={styles.emptyDay}></span>
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const selected = isSelected(day);
              return (
                <button
                  key={day}
                  style={{
                    ...styles.dayBtn,
                    ...(selected ? styles.daySelected : {}),
                  }}
                  onClick={() => selectDay(day)}
                >
                  {day}
                  {selected && <span style={styles.heartOverlay}>💖</span>}
                </button>
              );
            })}
          </div>
        </div>

        {selectedDate && (
          <p style={styles.selectedText}>💝 {formatDisplayDate(selectedDate)}</p>
        )}

        <button style={styles.submitButton} onClick={handleSubmit}>
          Save This Date 💌
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    padding: '1rem',
    overflow: 'hidden',
  },
  card: {
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '24px',
    padding: '2rem 1.5rem',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    maxWidth: '450px',
    width: '100%',
    maxHeight: '85vh',
    overflowY: 'auto',
  },
  emoji: { fontSize: '3rem', marginBottom: '0.5rem' },
  question: { fontSize: '1.6rem', color: '#7c3aed', fontFamily: '"Georgia", serif', marginBottom: '0.5rem' },
  subtitle: { color: '#888', fontSize: '0.95rem', marginBottom: '1.5rem' },
  calendar: {
    background: 'linear-gradient(135deg, #fff5f7, #fdf2f8)',
    borderRadius: '16px', padding: '1.2rem', marginBottom: '1.5rem', border: '2px solid #fde2e8',
  },
  calendarHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
  navBtn: { background: 'none', border: 'none', fontSize: '1.5rem', color: '#e74c7d', cursor: 'pointer', padding: '4px 12px', borderRadius: '50%', fontWeight: 'bold' },
  monthTitle: { fontSize: '1.1rem', fontWeight: 'bold', color: '#7c3aed', fontFamily: '"Georgia", serif' },
  weekdaysRow: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '0.5rem' },
  weekday: { fontSize: '0.75rem', color: '#e74c7d', fontWeight: 'bold', textAlign: 'center', padding: '4px 0' },
  daysGrid: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' },
  emptyDay: { width: '36px', height: '36px' },
  dayBtn: {
    width: '36px', height: '36px', border: 'none', borderRadius: '50%', background: 'transparent',
    cursor: 'pointer', fontSize: '0.85rem', color: '#555', position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', transition: 'all 0.2s',
  },
  daySelected: {
    background: 'linear-gradient(135deg, #e74c7d, #ff6b9d)', color: '#fff',
    fontWeight: 'bold', boxShadow: '0 2px 8px rgba(231,76,125,0.4)',
  },
  heartOverlay: { position: 'absolute', top: '-8px', right: '-6px', fontSize: '0.7rem' },
  selectedText: { color: '#e74c7d', fontWeight: 'bold', fontSize: '1rem', marginBottom: '1.5rem', fontFamily: '"Georgia", serif' },
  submitButton: {
    padding: '14px 40px', fontSize: '1.1rem', background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
    color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold',
    boxShadow: '0 4px 15px rgba(124,58,237,0.4)',
  },
};

export default PageTwo;