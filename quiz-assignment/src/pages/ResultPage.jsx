import React, { useState, useEffect } from 'react';
import { RefreshCcw } from 'lucide-react';

const ResultPage = ({ score, total, onRetry }) => {
  const [displayPercentage, setDisplayPercentage] = useState(0);

  useEffect(() => {
    const finalPercentage = Math.round((score / total) * 100);
    const duration = 1500; // Animation duration in ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic: starts fast, slows down at the end
      const ease = 1 - Math.pow(1 - progress, 3);
      
      setDisplayPercentage(Math.floor(finalPercentage * ease));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score, total]);
  
  return (
    <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
      <div className="bg-white/50 backdrop-blur-sm p-12 rounded-3xl shadow-xl max-w-lg mx-auto">
        <p className="text-lg font-medium mb-4 text-brand-text">Keep Learning!</p>
        <h2 className="text-4xl font-serif mb-2 text-brand-accent">Your Final score is</h2>
        <div className="text-8xl font-bold mb-8 text-brand-accent">
          {displayPercentage}%
        </div>
        <button
          onClick={onRetry}
          className="flex items-center justify-center gap-2 px-8 py-3 rounded-full mx-auto font-bold text-white bg-brand-primary transition-transform hover:scale-105"
        >
          <RefreshCcw size={20} />
          Start Again
        </button>
      </div>
    </div>
  );
};

export default ResultPage;