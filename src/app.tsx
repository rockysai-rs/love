import React, { useState } from 'react';
import PageOne from './components/pageone';
import PageTwo from './components/pagetwo';
import PageThree from './components/pagethree';
import PageFour from './components/pagefour';
import ConfirmationModal from './components/ConfirmationModal';

export const App = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dateChoice, setDateChoice] = useState('');
  const [activityChoice, setActivityChoice] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false); 

  const handlePageOneNext = () => setCurrentPage(2);

  const handlePageTwoNext = (date: string) => {
    setDateChoice(date);
    setCurrentPage(3);
  };

  const handlePageThreeNext = (activity: string, message: string) => {
    setActivityChoice(activity);
    setPersonalMessage(message);
    setShowConfirmation(true);
  };

  const handleConfirm = async () => {
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '17c5178d-9be6-4f2e-8cb4-4d982507836a',
          subject: 'Love Response from Your Special Someone! 💕',
          from_name: 'Love Webpage',
          answer: 'Said YES! 💝',
          chosen_date: dateChoice,
          activity: activityChoice,
          message: personalMessage || '(No message)',
        }),
      });
    } catch (e) {
      // still proceed to thank you page even if send fails
    }
    setShowConfirmation(false);
    setCurrentPage(4);
  };

  const handleCancelConfirmation = () => {
    setShowConfirmation(false);
  };

  return (
    <>
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root {
          height: 100%;
          overflow: hidden;
        }
      `}</style>
      {currentPage === 1 && <PageOne onNext={handlePageOneNext} />}
      {currentPage === 2 && <PageTwo onNext={handlePageTwoNext} />}
      {currentPage === 3 && <PageThree onNext={handlePageThreeNext} />}
      {currentPage === 4 && <PageFour />}
      {showConfirmation && (
        <ConfirmationModal
          date={dateChoice}
          activity={activityChoice}
          message={personalMessage}
          onConfirm={handleConfirm}
          onCancel={handleCancelConfirmation}
        />
      )}
    </>
  );
};

export default App;
