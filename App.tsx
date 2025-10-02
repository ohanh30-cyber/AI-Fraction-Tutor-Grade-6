
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AvatarType, Emotion, AvatarEmotion, Problem, TutorMessage, StudentData, EmotionAnalysis } from './types';
import { AVATAR_OPTIONS, PROBLEMS, MOTIVATIONAL_QUOTES_CORRECT, MOTIVATIONAL_QUOTES_INCORRECT } from './constants';
import { getTutorResponse } from './services/geminiService';
import Avatar from './components/Avatar';
import ProgressBar from './components/ProgressBar';
import TutorFeed from './components/TutorFeed';
import ProblemArea from './components/ProblemArea';
import CameraPreview from './components/CameraPreview';
import PrivacyModal from './components/PrivacyModal';
import Dashboard from './components/Dashboard';
import DevPanel from './components/DevPanel';

type View = 'login' | 'tutor' | 'dashboard';

const LOCAL_STORAGE_KEY = 'aiTutorProgress';
const SOUND_URLS = {
  CORRECT: 'https://cdn.pixabay.com/audio/2022/03/15/audio_22182b3a29.mp3',
  INCORRECT: 'https://cdn.pixabay.com/audio/2022/03/10/audio_b51a4d12f3.mp3',
  HINT: 'https://cdn.pixabay.com/audio/2022/03/15/audio_a44ad1f221.mp3',
};


export default function App() {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarType | null>(null);
  const [view, setView] = useState<View>('login');
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState(false);
  
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [tutorMessages, setTutorMessages] = useState<TutorMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const [avatarEmotion, setAvatarEmotion] = useState<AvatarEmotion>(AvatarEmotion.Idle);
  const [progress, setProgress] = useState(0);
  const [confidence, setConfidence] = useState(50);
  const [detectedEmotion, setDetectedEmotion] = useState<Emotion>(Emotion.Neutral);
  const [isMuted, setIsMuted] = useState(false);
  const emotionCooldownRef = useRef(false);
  
  // Dev Mode State
  const [isDevMode, setIsDevMode] = useState(false);
  const [latestEmotionAnalysis, setLatestEmotionAnalysis] = useState<EmotionAnalysis | null>(null);
  const [emotionHistory, setEmotionHistory] = useState<{ emotion: Emotion, timestamp: Date }[]>([]);

  const correctSoundRef = useRef<HTMLAudioElement | null>(null);
  const incorrectSoundRef = useRef<HTMLAudioElement | null>(null);
  const hintSoundRef = useRef<HTMLAudioElement | null>(null);
  const isInitialLoad = useRef(true);

  // Initialize audio elements once.
  useEffect(() => {
    correctSoundRef.current = new Audio(SOUND_URLS.CORRECT);
    incorrectSoundRef.current = new Audio(SOUND_URLS.INCORRECT);
    hintSoundRef.current = new Audio(SOUND_URLS.HINT);
    // Set a subtle volume
    correctSoundRef.current.volume = 0.3;
    incorrectSoundRef.current.volume = 0.3;
    hintSoundRef.current.volume = 0.4;
  }, []);

  // Load state from Local Storage on initial mount
  useEffect(() => {
    try {
      const savedDataJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedDataJSON) {
        const savedData = JSON.parse(savedDataJSON);
        if (savedData.name && savedData.selectedAvatar) {
          setName(savedData.name);
          setSelectedAvatar(savedData.selectedAvatar);
          setCurrentProblemIndex(savedData.currentProblemIndex ?? 0);
          setCurrentStep(savedData.currentStep ?? 0);
          setTutorMessages(savedData.tutorMessages ?? []);
          setProgress(savedData.progress ?? 0);
          setConfidence(savedData.confidence ?? 50);
          setCameraPermissionGranted(savedData.cameraPermissionGranted ?? false);
          setIsMuted(savedData.isMuted ?? false); // Load mute state
          setView('tutor');
        }
      }
    } catch (error) {
      console.error("Failed to load state from local storage:", error);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } finally {
        isInitialLoad.current = false;
    }
  }, []);

  // Save state to Local Storage whenever it changes
  useEffect(() => {
    if ((view === 'tutor' || view === 'dashboard') && !isInitialLoad.current) {
      try {
        const stateToSave = {
          name,
          selectedAvatar,
          currentProblemIndex,
          currentStep,
          tutorMessages,
          progress,
          confidence,
          cameraPermissionGranted,
          isMuted, // Save mute state
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
      } catch (error) {
        console.error("Failed to save state to local storage:", error);
      }
    }
  }, [name, selectedAvatar, currentProblemIndex, currentStep, tutorMessages, progress, confidence, cameraPermissionGranted, view, isMuted]);

  // Text-to-Speech function
  const speak = useCallback((text: string) => {
    if (isMuted) return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.95;

    window.speechSynthesis.cancel(); // Stop any previous speech
    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  // Speak the latest AI message when it's added
  useEffect(() => {
    if (isInitialLoad.current) return;

    const lastMessage = tutorMessages[tutorMessages.length - 1];
    if (lastMessage && lastMessage.sender === 'ai') {
        speak(lastMessage.text);
    }
  }, [tutorMessages, speak]);

  // Cleanup speech on unmount
  useEffect(() => {
      return () => {
          window.speechSynthesis.cancel();
      }
  }, []);
  
  useEffect(() => {
    if (view === 'tutor' && tutorMessages.length === 0) {
      setTutorMessages([
          { sender: 'ai', text: `Hai ${name}! Selamat datang di Tutor Cerdas. Mari kita pecahkan soal pertama!` }, 
          { sender: 'ai', text: PROBLEMS[currentProblemIndex].question }, 
          { sender: 'ai', text: PROBLEMS[currentProblemIndex].steps[currentStep].prompt }
      ]);
    }
  }, [view, name, currentProblemIndex, currentStep, tutorMessages.length]);

  const playSound = useCallback((soundRef: React.RefObject<HTMLAudioElement>) => {
    if (!isMuted && soundRef.current) {
        soundRef.current.currentTime = 0;
        soundRef.current.play().catch(e => console.error("Error playing audio:", e));
    }
  }, [isMuted]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && selectedAvatar) {
        setShowPrivacyModal(true);
    }
  };
  
  const handlePrivacyAccept = () => {
    setShowPrivacyModal(false);
    setCameraPermissionGranted(true);
    setView('tutor');
  };

  const handlePrivacyDecline = () => {
    setShowPrivacyModal(false);
    setCameraPermissionGranted(false);
    setView('tutor');
  };

  const startProblem = useCallback((index: number) => {
    if (index >= 0 && index < PROBLEMS.length) {
        window.speechSynthesis.cancel();
        setCurrentProblemIndex(index);
        setCurrentStep(0);
        setUserInput('');
        setTutorMessages([
            { sender: 'ai', text: `Mari kita kerjakan soal #${index + 1}.` },
            { sender: 'ai', text: PROBLEMS[index].question },
            { sender: 'ai', text: PROBLEMS[index].steps[0].prompt }
        ]);
    }
  }, []);

  const handlePreviousProblem = () => {
    if (currentProblemIndex > 0) {
        startProblem(currentProblemIndex - 1);
    }
  };

  const handleNextProblem = () => {
    if (currentProblemIndex < PROBLEMS.length - 1) {
        startProblem(currentProblemIndex + 1);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!userInput.trim() || isChecking) return;

    setIsChecking(true);
    setAvatarEmotion(AvatarEmotion.Thinking);

    const currentProblem = PROBLEMS[currentProblemIndex];
    const userMessage: TutorMessage = { sender: 'user', text: userInput };
    setTutorMessages(prev => [...prev, userMessage]);

    const isCorrect = userInput.trim().toLowerCase() === currentProblem.steps[currentStep].expectedAnswer.toLowerCase();
    
    await new Promise(res => setTimeout(res, 1000));
    
    const aiResponseText = await getTutorResponse(
        currentProblem.question,
        currentProblem.steps[currentStep].prompt,
        userInput,
        isCorrect
    );
    
    const aiMessage: TutorMessage = { sender: 'ai', text: aiResponseText };
    setTutorMessages(prev => [...prev, aiMessage]);

    if (isCorrect) {
        playSound(correctSoundRef);
        setAvatarEmotion(AvatarEmotion.Cheering);
        setConfidence(c => Math.min(100, c + 10));
        
        if (currentStep < currentProblem.steps.length - 1) {
            setCurrentStep(prev => prev + 1);
            const nextStepMessage: TutorMessage = { sender: 'ai', text: currentProblem.steps[currentStep + 1].prompt };
            setTimeout(() => setTutorMessages(prev => [...prev, nextStepMessage]), 1200);
        } else {
            const congratsMessage: TutorMessage = { sender: 'ai', text: `Selamat! Kamu berhasil menyelesaikan soal ini! Klik "Lanjut" untuk soal berikutnya.` };
            setTimeout(() => setTutorMessages(prev => [...prev, congratsMessage]), 1200);
            setProgress(p => p + (100 / PROBLEMS.length));
        }
    } else {
        playSound(incorrectSoundRef);
        setAvatarEmotion(AvatarEmotion.Encouraging);
        setConfidence(c => Math.max(0, c - 5));
    }
    
    setUserInput('');
    setIsChecking(false);
     setTimeout(() => setAvatarEmotion(AvatarEmotion.Idle), 2000);
  };

  const handleEmotionChange = useCallback((analysis: EmotionAnalysis) => {
    setLatestEmotionAnalysis(analysis); // Store raw analysis for dev panel

    const derivePrimaryEmotion = (scores: EmotionAnalysis): Emotion => {
        if (scores.happy > 0.7) return Emotion.Confident;
        if (scores.surprised > 0.6) return Emotion.Confused;
        if (scores.angry > 0.3 || scores.sad > 0.4) return Emotion.Frustrated;
        let dominantEmotion = Emotion.Neutral;
        let maxScore = scores.neutral || 0;
        for (const [emotion, score] of Object.entries(scores)) {
            if (score > maxScore) {
                maxScore = score;
                dominantEmotion = emotion as Emotion;
            }
        }
        return dominantEmotion;
    };
    
    const primaryEmotion = derivePrimaryEmotion(analysis);
    setDetectedEmotion(primaryEmotion);

    setEmotionHistory(prevHistory => {
        const newHistory = [{ emotion: primaryEmotion, timestamp: new Date() }, ...prevHistory];
        return newHistory.slice(0, 20); // Keep last 20 entries
    });

    if (emotionCooldownRef.current) return;

    let responseText = '';
    if (primaryEmotion === Emotion.Confident) {
      responseText = `Hebat, ${name}! Wajahmu terlihat sangat percaya diri. Teruskan semangatmu!`;
      setConfidence(c => Math.min(100, c + 2));
    } else if (primaryEmotion === Emotion.Frustrated || primaryEmotion === Emotion.Confused) {
      responseText = `Jangan khawatir, ${name}. Kalau kamu merasa sedikit bingung, itu wajar. Mau coba petunjuk tambahan?`;
      setConfidence(c => Math.max(0, c - 2));
    }

    if (responseText) {
      playSound(hintSoundRef);
      emotionCooldownRef.current = true;
      const aiMessage: TutorMessage = { sender: 'ai', text: responseText, isHint: true };
      setTutorMessages(prev => [...prev, aiMessage]);
      setTimeout(() => { emotionCooldownRef.current = false; }, 120000);
    }
  }, [name, playSound]);

  if (view === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-100 p-4">
        {showPrivacyModal && <PrivacyModal onAccept={handlePrivacyAccept} onDecline={handlePrivacyDecline} />}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">
            <h1 className="text-3xl font-bold text-blue-600 mb-2">Selamat Datang!</h1>
            <p className="text-gray-600 mb-6">Siap belajar pecahan hari ini?</p>
            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ketik namamu di sini..."
                    className="w-full p-3 border-2 border-blue-200 rounded-lg mb-4 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                />
                <h2 className="text-lg font-semibold text-gray-700 mb-3">Pilih Avatarmu:</h2>
                <div className="flex justify-center gap-4 mb-6">
                    {AVATAR_OPTIONS.map(avatar => (
                        <button type="button" key={avatar.type} onClick={() => setSelectedAvatar(avatar.type)} className={`p-2 rounded-full transition-transform transform hover:scale-110 ${selectedAvatar === avatar.type ? 'bg-yellow-300 ring-4 ring-yellow-400' : 'bg-gray-100'}`}>
                            <img src={avatar.url} alt={avatar.type} className="w-16 h-16"/>
                        </button>
                    ))}
                </div>
                <button type="submit" disabled={!name || !selectedAvatar} className="w-full bg-green-500 text-white font-bold py-3 rounded-lg text-xl shadow-md hover:bg-green-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed">
                    Mulai Belajar
                </button>
            </form>
        </div>
      </div>
    );
  }
  
  if (view === 'dashboard') {
    return <Dashboard onBack={() => setView('tutor')} />;
  }

  return (
    <div className="min-h-screen bg-blue-50 text-gray-800 p-2 sm:p-4 lg:p-6">
      <header className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-4">
              {selectedAvatar && <Avatar avatar={selectedAvatar} emotion={avatarEmotion} />}
              <div>
                  <h1 className="text-2xl font-bold text-blue-800">{name}'s Learning Journey</h1>
                  <div className="flex items-center gap-2 mt-1">
                      <button 
                          onClick={handlePreviousProblem} 
                          disabled={currentProblemIndex === 0}
                          className="px-3 py-1 bg-white border border-blue-300 rounded-md text-sm font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Soal Sebelumnya"
                      >
                          &lt; Kembali
                      </button>
                      <span className="text-sm font-semibold text-gray-600" aria-live="polite">
                          Soal {currentProblemIndex + 1} / {PROBLEMS.length}
                      </span>
                      <button 
                          onClick={handleNextProblem} 
                          disabled={currentProblemIndex === PROBLEMS.length - 1}
                          className="px-3 py-1 bg-white border border-blue-300 rounded-md text-sm font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Soal Berikutnya"
                      >
                          Lanjut &gt;
                      </button>
                  </div>
              </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDevMode(prev => !prev)} className="text-2xl w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-gray-100" aria-label={isDevMode ? "Hide Dev Panel" : "Show Dev Panel"}>
                ⚙️
            </button>
            <button onClick={() => {
                setIsMuted(prev => !prev);
                if (!isMuted) window.speechSynthesis.cancel();
            }} className="text-2xl w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-gray-100" aria-label={isMuted ? "Bunyikan suara" : "Matikan suara"}>
                {isMuted ? '🔇' : '🔊'}
            </button>
            <button onClick={() => setView('dashboard')} className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">Dashboard Guru</button>
            <div className="flex flex-col items-end gap-2">
                {cameraPermissionGranted && <CameraPreview onEmotionChange={handleEmotionChange} />}
                {isDevMode && latestEmotionAnalysis && (
                    <DevPanel analysis={latestEmotionAnalysis} history={emotionHistory} />
                )}
            </div>
          </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 flex flex-col">
            <div className="flex-grow">
              <ProblemArea question={PROBLEMS[currentProblemIndex].question} />
            </div>
            <ProgressBar progress={progress} confidence={confidence} />
        </div>

        <div className="lg:col-span-1 bg-white rounded-2xl shadow-lg p-6 flex flex-col h-[80vh]">
            <TutorFeed messages={tutorMessages} />
            <div className="mt-4 flex">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSubmitAnswer()}
                    placeholder="Ketik jawabanmu..."
                    className="flex-grow p-3 border-2 border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isChecking}
                />
                <button
                    onClick={handleSubmitAnswer}
                    disabled={isChecking}
                    className="bg-blue-600 text-white px-6 py-3 font-semibold rounded-r-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {isChecking ? '...' : 'Kirim'}
                </button>
            </div>
        </div>
      </main>
    </div>
  );
}
