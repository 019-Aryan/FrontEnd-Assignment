import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import QuestionCard from '../components/QuestionCard';
import ProgressBar from '../components/ProgressBar';

const QUESTIONS = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink", "Moo-Moo"],
    correct: "Meow-Meow"
  },
  {
    id: 2,
    question: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books", "Sand"],
    correct: "Ice Cream"
  },
  {
    id: 3,
    question: "What color are bananas?",
    options: ["Blue", "Yellow", "Red", "Purple"],
    correct: "Yellow"
  },
  {
    id: 4,
    question: "How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred", "Zero"],
    correct: "Infinite"
  }
];

const QuizPage = ({ onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleSelect = (option) => {
    setAnswers(prev => ({ ...prev, [currentIndex]: option }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      let score = 0;
      QUESTIONS.forEach((q, index) => {
        if (answers[index] === q.correct) score++;
      });
      onFinish(score);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return (
    <div className="flex-1 flex flex-col justify-center w-full max-w-4xl mx-auto">
       <ProgressBar current={currentIndex} total={QUESTIONS.length} />
       <QuestionCard 
          data={QUESTIONS[currentIndex]} 
          selectedOption={answers[currentIndex]}
          onSelect={handleSelect}
        />
        <div className="mt-12 flex justify-end gap-3">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-3 rounded-lg bg-brand-primary/20 hover:bg-black/5 disabled:opacity-30"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            disabled={!answers[currentIndex]}
            className="p-3 rounded-lg bg-brand-primary hover:brightness-95 disabled:opacity-50"
          >
            {currentIndex === QUESTIONS.length - 1 ? <span className="font-bold px-2">Submit</span> : <ChevronRight size={24} />}
          </button>
        </div>
    </div>
  );
};

export default QuizPage;