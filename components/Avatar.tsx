import React from 'react';
import { AvatarType, AvatarEmotion } from '../types';
import { AVATAR_OPTIONS } from '../constants';

interface AvatarProps {
  avatar: AvatarType;
  emotion: AvatarEmotion;
}

const Avatar: React.FC<AvatarProps> = ({ avatar, emotion }) => {
  const avatarData = AVATAR_OPTIONS.find(opt => opt.type === avatar);

  let emotionClass = '';
  switch (emotion) {
    case AvatarEmotion.Cheering:
      emotionClass = 'animate-bounce';
      break;
    case AvatarEmotion.Thinking:
      emotionClass = 'animate-pulse';
      break;
    case AvatarEmotion.Encouraging:
      emotionClass = 'transform transition-transform duration-500 ease-in-out scale-110';
      break;
    case AvatarEmotion.Idle:
    default:
      emotionClass = 'animate-idle';
      break;
  }

  if (!avatarData) return null;

  return (
    <>
      <style>{`
        @keyframes idle-animation {
          0%, 100% {
            transform: translateY(-2px) rotate(-1deg);
          }
          50% {
            transform: translateY(2px) rotate(1deg);
          }
        }
        .animate-idle {
          animation: idle-animation 4s ease-in-out infinite;
        }
      `}</style>
      <div className={`p-2 bg-white rounded-full shadow-md ${emotionClass}`}>
        <img src={avatarData.url} alt={avatarData.type} className="w-16 h-16" />
      </div>
    </>
  );
};

export default Avatar;