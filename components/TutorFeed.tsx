
import React, { useRef, useEffect } from 'react';
import { TutorMessage } from '../types';

interface TutorFeedProps {
  messages: TutorMessage[];
}

const TutorFeed: React.FC<TutorFeedProps> = ({ messages }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-grow flex flex-col space-y-4 pr-2 overflow-y-auto">
      <h2 className="text-xl font-bold text-gray-700 sticky top-0 bg-white pb-2">Feed Tutor Cerdas</h2>
      {messages.map((msg, index) => (
        <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
          {msg.sender === 'ai' && (
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
              AI
            </div>
          )}
          <div
            className={`max-w-xs md:max-w-sm lg:max-w-md p-3 rounded-2xl ${
              msg.sender === 'user'
                ? 'bg-blue-500 text-white rounded-br-none'
                : msg.isHint
                ? 'bg-yellow-200 text-yellow-900 border border-yellow-400 rounded-bl-none'
                : 'bg-gray-200 text-gray-800 rounded-bl-none'
            }`}
          >
            <p className="text-sm">{msg.text}</p>
          </div>
        </div>
      ))}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default TutorFeed;
