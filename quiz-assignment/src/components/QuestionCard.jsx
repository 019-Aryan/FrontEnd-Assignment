import React from 'react';

const QuestionCard = ({ data, selectedOption, onSelect }) => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-brand-primary p-8 rounded-xl mb-6 text-center shadow-sm">
        <h3 className="text-xl font-medium text-brand-text">
          {data.id}. {data.question}
        </h3>
      </div>
      <div className="flex flex-col gap-4">
        {data.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(option)}
            className={`
              p-4 rounded-xl text-center font-medium transition-all duration-200 border-2
              hover:scale-[1.01] active:scale-[0.99]
              ${selectedOption === option 
                ? 'bg-white border-brand-accent shadow-md' 
                : 'bg-white/50 border-transparent hover:bg-white/80'
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;