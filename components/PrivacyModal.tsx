
import React from 'react';

interface PrivacyModalProps {
  onAccept: () => void;
  onDecline: () => void;
}

const PrivacyModal: React.FC<PrivacyModalProps> = ({ onAccept, onDecline }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center transform transition-all scale-100">
        <img src="https://img.icons8.com/officel/80/robot.png" alt="Tutor Avatar" className="w-24 h-24 mx-auto -mt-20 mb-4"/>
        <h2 className="text-2xl font-bold text-blue-600 mb-4">Hai! Izin pakai kamera ya?</h2>
        <p className="text-gray-600 mb-6 text-base">
          Tenang saja, ini hanya agar aku bisa tahu kapan kamu butuh bantuan atau sedang semangat.
          <br/><strong className="text-red-500">Videomu tidak akan direkam dan tidak akan disimpan.</strong> Aman, kok!
        </p>
        <div className="flex justify-center gap-4">
          <button onClick={onDecline} className="px-8 py-3 bg-gray-300 text-gray-800 font-bold rounded-lg hover:bg-gray-400 transition">
            Lain Kali
          </button>
          <button onClick={onAccept} className="px-8 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition">
            Tentu, Boleh!
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyModal;
