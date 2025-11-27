import React from 'react';

const ProgressBar = ({ current, total }) => {
  return (
    <div className="flex gap-2 mb-8 w-full max-w-lg mx-auto px-4">
      {Array.from({ length: total }).map((_, index) => (
        <div 
          key={index}
          className={`h-2 flex-1 rounded-full transition-all duration-300 ${
            index <= current ? 'bg-brand-accent' : 'bg-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

export default ProgressBar;