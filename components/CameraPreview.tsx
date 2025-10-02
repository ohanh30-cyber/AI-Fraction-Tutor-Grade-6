import React, { useRef, useEffect, useCallback } from 'react';
import { EmotionAnalysis } from '../types';

declare const faceapi: any;

interface CameraPreviewProps {
  onEmotionChange: (analysis: EmotionAnalysis) => void;
}

const CameraPreview: React.FC<CameraPreviewProps> = ({ onEmotionChange }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelsLoaded = useRef(false);
  const detectionInterval = useRef<number | null>(null);
  const captureInterval = useRef<number | null>(null);

  const loadModels = useCallback(async () => {
    if (modelsLoaded.current) return;
    const MODEL_URL = 'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights';
    try {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);
      modelsLoaded.current = true;
      console.log("Face-api models loaded");
    } catch (error) {
      console.error("Error loading face-api models:", error);
    }
  }, []);

  const startVideo = useCallback(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch(err => console.error("Error accessing camera:", err));
  }, []);

  const handleDetections = useCallback(async () => {
    if (videoRef.current && !videoRef.current.paused && modelsLoaded.current) {
      const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
      if (detections && detections.length > 0 && detections[0].expressions) {
        // Pass the raw, detailed analysis object with confidence scores
        onEmotionChange(detections[0].expressions);
      }
    }
  }, [onEmotionChange]);

  const captureFrame = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
        const context = canvasRef.current.getContext('2d');
        if (context) {
            canvasRef.current.width = videoRef.current.videoWidth;
            canvasRef.current.height = videoRef.current.videoHeight;
            context.drawImage(videoRef.current, 0, 0, videoRef.current.videoWidth, videoRef.current.videoHeight);
            
            const dataUrl = canvasRef.current.toDataURL('image/jpeg');
            // In a real app, this dataUrl could be sent to a service to be saved.
        }
    }
  }, []);

  useEffect(() => {
    async function setup() {
      await loadModels();
      startVideo();
    }
    setup();

    return () => {
      if (detectionInterval.current) clearInterval(detectionInterval.current);
      if (captureInterval.current) clearInterval(captureInterval.current);
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadModels, startVideo]);

  useEffect(() => {
    if (modelsLoaded.current) {
      detectionInterval.current = window.setInterval(handleDetections, 5000); // Check emotion every 5s
      captureInterval.current = window.setInterval(captureFrame, 90000); // Capture frame every 90s
    }
    return () => {
      if (detectionInterval.current) clearInterval(detectionInterval.current);
      if (captureInterval.current) clearInterval(captureInterval.current);
    }
  }, [handleDetections, captureFrame]);


  return (
    <div className="relative w-28 h-20 bg-gray-900 rounded-lg shadow-lg overflow-hidden border-2 border-blue-300">
      <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
      <canvas ref={canvasRef} className="hidden"></canvas>
      <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-white text-xs p-1 flex items-center justify-center gap-1">
        <span className="text-green-400">🔒</span>
        <span className="font-mono">Aman & Privat</span>
      </div>
    </div>
  );
};

export default CameraPreview;