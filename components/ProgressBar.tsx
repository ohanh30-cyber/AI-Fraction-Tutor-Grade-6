
import React from 'react';

interface ProgressBarProps {
  progress: number;
  confidence: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, confidence }) => {
  const flowerSize = 20 + (progress / 100) * 80; // size from 20 to 100px
  const stemHeight = progress; // height from 0 to 100%

  // Confidence affects color: low -> yellow, mid -> orange, high -> red
  const confidenceColor = confidence < 40 ? '#fde047' : confidence < 75 ? '#fb923c' : '#f87171';

  return (
    <div className="mt-6">
      <h3 className="font-bold text-center text-gray-600 mb-2">Tingkat Kemajuan & Percaya Diri</h3>
      <div className="flex items-end justify-center h-40 bg-blue-100 rounded-lg p-4 gap-8">
        {/* Progress Bar */}
        <div className="w-1/2">
            <p className="text-sm font-semibold text-blue-800">Kemajuan Belajar</p>
            <div className="w-full bg-gray-200 rounded-full h-4 mt-1">
                <div className="bg-green-500 h-4 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-right text-sm font-bold mt-1">{Math.round(progress)}%</p>
        </div>

        {/* Confidence Flower */}
        <div className="w-1/2 flex flex-col items-center">
             <div style={{ height: `${flowerSize}px`, width: `${flowerSize}px`, transition: 'all 0.5s ease' }} className="relative">
                <div className="absolute inset-0 rounded-full" style={{ backgroundColor: confidenceColor, transition: 'background-color 0.5s ease' }}></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-yellow-300 rounded-full border-4 border-yellow-400"></div>
             </div>
             <div className="w-2 bg-green-600" style={{ height: `${stemHeight}px`, transition: 'height 0.5s ease' }}></div>
             <p className="text-sm font-semibold text-orange-800 mt-1">Bunga Percaya Diri</p>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
