export enum AvatarType {
  Cat = 'Cat',
  Dog = 'Dog',
  Robot = 'Robot',
  Dino = 'Dino',
}

export enum Emotion {
  Neutral = 'neutral',
  Happy = 'happy',
  Surprised = 'surprised',
  Sad = 'sad',
  Angry = 'angry',
  Fearful = 'fearful',
  Disgusted = 'disgusted',
  Confident = 'confident',
  Frustrated = 'frustrated',
  Confused = 'confused',
  Unknown = 'unknown',
}

export enum AvatarEmotion {
  Idle = 'idle',
  Cheering = 'cheering',
  Encouraging = 'encouraging',
  Thinking = 'thinking',
}

export interface Problem {
  id: number;
  question: string;
  steps: {
    prompt: string;
    expectedAnswer: string;
  }[];
}

export interface TutorMessage {
  sender: 'ai' | 'user';
  text: string;
  isHint?: boolean;
}

export interface StudentData {
    id: number;
    name: string;
    progress: number;
    confidence: number;
    frustrationEvents: number;
    lastSeen: string;
}

export type EmotionAnalysis = Record<string, number>;
