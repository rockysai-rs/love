import React, { useState } from 'react';
import PageOne from './components/PageOne';
import PageTwo from './components/PageTwo';
import PageThree from './components/PageThree';
import PageFour from './components/PageFour';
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

  const handleConfirm = () => {
    const subject = encodeURIComponent('Love Response from Your Special Someone!');
    const body = encodeURIComponent(
      `Hey! Here are the responses:\n\n` +
      `Said YES!\n` +
      `Chosen Date: ${dateChoice}\n` +
      `Activity: ${activityChoice}\n` +
      `Message: ${personalMessage || '(No message)'}\n\n` +
      `Sent with love`
    );
    window.open(`mailto:nrakeshnataraj@gmail.com?subject=${subject}&body=${body}`, '_blank');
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