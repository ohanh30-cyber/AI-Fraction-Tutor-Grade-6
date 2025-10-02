
import React from 'react';

interface ProblemAreaProps {
  question: string;
}

const ProblemArea: React.FC<ProblemAreaProps> = ({ question }) => {
  return (
    <div className="p-6 bg-yellow-100 rounded-xl border-2 border-yellow-300">
      <h2 className="text-xl font-bold text-yellow-800 mb-2">Soal Untukmu!</h2>
      <p className="text-2xl text-gray-700 leading-relaxed">
        {question}
      </p>
    </div>
  );
};

export default ProblemArea;
