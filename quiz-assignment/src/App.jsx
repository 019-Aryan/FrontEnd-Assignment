import React, { useState } from 'react';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';

function App() {
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const totalQuestions = 4; 

  const handleFinish = (finalScore) => {
    setScore(finalScore);
    setIsFinished(true);
  };

  const handleRetry = () => {
    setIsFinished(false);
    setScore(0);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-brand-bg relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
      
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-md rounded-[3rem] shadow-2xl overflow-hidden relative min-h-[600px] flex flex-col p-8 md:p-12 border border-white/50">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-serif mb-3 text-brand-accent">
            Test <span className="italic">Your</span> Knowledge
          </h1>
          {!isFinished && (
            <div className="inline-block px-4 py-1 rounded-full bg-white/60 text-sm font-medium text-gray-600">
              Answer all questions to see your results
            </div>
          )}
        </div>
        
        {isFinished ? (
          <ResultPage score={score} total={totalQuestions} onRetry={handleRetry} />
        ) : (
          <QuizPage onFinish={handleFinish} />
        )}

        {!isFinished && (
          <div className="absolute bottom-8 left-8 hidden md:block animate-bounce">
            <div className="bg-white p-3 rounded-xl rounded-bl-none shadow-lg mb-2 relative transform -rotate-6 border border-gray-100">
              <span className="font-handwriting text-lg font-bold text-gray-800">Best of Luck!</span>
            </div>
             <div className="w-12 h-12 bg-gray-200 rounded-full border-4 border-white shadow-md ml-2 relative overflow-hidden">
               <div className="absolute top-3 left-2 w-2 h-2 bg-black rounded-full"></div>
               <div className="absolute top-3 right-2 w-2 h-2 bg-black rounded-full"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;