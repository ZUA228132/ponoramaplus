import React, { useRef, useState, useEffect, useCallback } from 'react';
import type { Task } from '../types';
import { ChevronLeftIcon, RecordIcon, StopIcon, RedoIcon } from './icons';

interface CaptureScreenProps {
  task: Task;
  onBack: () => void;
  onComplete: () => void;
}

type CaptureState = 'idle' | 'recording' | 'preview';

const CaptureScreen: React.FC<CaptureScreenProps> = ({ task, onBack, onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [captureState, setCaptureState] = useState<CaptureState>('idle');
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    setVideoUrl(null);
    setCaptureState('idle');
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: true,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera: ", err);
      alert("Не вдалося отримати доступ до камери. Перевірте дозволи у налаштуваннях браузера.");
    }
  }, [stream]);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStartRecording = () => {
    if (stream) {
      setRecordedChunks([]);
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setRecordedChunks((prev) => [...prev, event.data]);
        }
      };
      mediaRecorderRef.current.start();
      setCaptureState('recording');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setCaptureState('preview');
    }
  };

  useEffect(() => {
    if (captureState === 'preview' && recordedChunks.length > 0) {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      if (videoRef.current) {
          videoRef.current.srcObject = null;
          videoRef.current.src = url;
          videoRef.current.loop = true;
          videoRef.current.play();
      }
    }
  }, [captureState, recordedChunks]);

  const handleSubmit = () => {
    // Here you would typically upload the video
    alert('Відео успішно "відправлено"!');
    onComplete();
  };
  
  const handleRetake = () => {
    startCamera();
  }

  const renderControls = () => {
    switch (captureState) {
      case 'recording':
        return (
          <button onClick={handleStopRecording} className="w-20 h-20 rounded-full bg-red-500 flex items-center justify-center border-4 border-red-300 animate-pulse">
            <StopIcon className="w-8 h-8 text-white" />
          </button>
        );
      case 'preview':
        return (
            <div className="flex items-center gap-8">
                <button onClick={handleRetake} className="flex flex-col items-center gap-1 text-white">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                         <RedoIcon className="w-8 h-8" />
                    </div>
                    <span className="text-sm">Перезняти</span>
                </button>
                <button onClick={handleSubmit} className="w-24 h-24 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-bold flex items-center justify-center text-center leading-tight">
                   Відправити
                </button>
            </div>
        );
      case 'idle':
      default:
        return (
          <button onClick={handleStartRecording} className="w-20 h-20 rounded-full bg-white flex items-center justify-center border-4 border-slate-400 transition-transform active:scale-95">
            <div className="w-16 h-16 rounded-full bg-red-500 animate-pulse"></div>
          </button>
        );
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col animate-slide-in">
      <header className="absolute top-0 left-0 right-0 z-10 flex items-center p-4 bg-gradient-to-b from-black/50 to-transparent">
        <button onClick={onBack} className="p-2 rounded-full bg-black/30 hover:bg-black/50">
          <ChevronLeftIcon className="w-6 h-6 text-white" />
        </button>
        <div className="ml-4">
          <h1 className="text-xl font-bold text-white truncate">{task.title}</h1>
          <p className="text-sm text-gray-300">Нагорода: ${task.reward.toFixed(2)}</p>
        </div>
      </header>

      <div className="flex-1 bg-black flex items-center justify-center">
        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
      </div>
      
      <footer className="h-48 p-4 bg-gradient-to-t from-black/50 to-transparent flex flex-col items-center justify-center">
        {renderControls()}
      </footer>
    </div>
  );
};

export default CaptureScreen;