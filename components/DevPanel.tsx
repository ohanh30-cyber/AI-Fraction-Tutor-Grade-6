import React from 'react';
import { Emotion, EmotionAnalysis } from '../types';

interface DevPanelProps {
  analysis: EmotionAnalysis;
  history: { emotion: Emotion; timestamp: Date }[];
}

const DevPanel: React.FC<DevPanelProps> = ({ analysis, history }) => {
  const sortedEmotions = Object.entries(analysis).sort(([, a], [, b]) => b - a);

  return (
    <div className="w-72 bg-gray-800 text-white p-3 rounded-lg shadow-xl text-xs font-mono border-2 border-yellow-400">
      <h4 className="font-bold text-sm mb-2 text-yellow-300 border-b border-gray-600 pb-1">Dev: Emotion Analysis</h4>

      {/* Scores section */}
      <div className="space-y-1 mb-3">
        {sortedEmotions.map(([emotion, score]) => (
          <div key={emotion} className="flex justify-between items-center gap-2">
            <span className="capitalize text-gray-300 w-16 truncate">{emotion}</span>
            <div className="flex-grow bg-gray-600 rounded-full h-2.5">
              <div
                className="bg-green-500 h-2.5 rounded-full"
                style={{ width: `${score * 100}%` }}
              ></div>
            </div>
            <span className="text-gray-400 w-8 text-right">{(score * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>

      {/* History section */}
      <div>
        <h5 className="font-bold mb-1 text-yellow-300 border-b border-gray-600 pb-1">Emotion History</h5>
        <ul className="h-24 overflow-y-auto space-y-1 pr-2 mt-2 custom-scrollbar">
          {history.length > 0 ? (
            history.map((entry, index) => (
              <li key={index} className="flex justify-between text-gray-400 hover:bg-gray-700 rounded px-1">
                <span className="text-gray-300">{entry.emotion}</span>
                <span>
                  {entry.timestamp.toLocaleTimeString()}
                </span>
              </li>
            ))
          ) : (
            <li className="text-gray-500 italic">No history yet...</li>
          )}
        </ul>
      </div>
       <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #2d3748; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #718096; 
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a0aec0; 
        }
      `}</style>
    </div>
  );
};

export default DevPanel;
