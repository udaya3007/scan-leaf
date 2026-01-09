
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { LanguageCode, translations } from '../i18n';

interface ScannerProps {
  onCapture: (base64: string) => void;
  isLoading: boolean;
  lang: LanguageCode;
}

const Scanner: React.FC<ScannerProps> = ({ onCapture, isLoading, lang }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [shutterActive, setShutterActive] = useState(false);

  const t = translations[lang] || translations.en;

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsCameraActive(false);
    }
  }, [stream]);

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      setShutterActive(true);
      setTimeout(() => setShutterActive(false), 300);

      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const base64 = canvasRef.current.toDataURL('image/jpeg', 0.8).split(',')[1];
        onCapture(base64);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        onCapture(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
      <div className="relative aspect-square sm:aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
        {isCameraActive ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Scanner UI Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 border-[30px] border-slate-900/40"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 border-2 border-emerald-400/50 rounded-lg flex items-center justify-center">
                 <div className="w-full h-0.5 bg-emerald-400/80 shadow-[0_0_15px_rgba(52,211,153,0.8)] absolute animate-[scan_2s_ease-in-out_infinite]"></div>
                 <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-emerald-400 rounded-tl-md"></div>
                 <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-emerald-400 rounded-tr-md"></div>
                 <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-emerald-400 rounded-bl-md"></div>
                 <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-emerald-400 rounded-br-md"></div>
              </div>
            </div>
            {/* Shutter Effect */}
            {shutterActive && <div className="absolute inset-0 bg-white z-30"></div>}
          </>
        ) : (
          <div className="text-center p-8">
            <div className="bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
               <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <p className="text-slate-400 mb-6 font-bold tracking-wide uppercase text-xs">{t.heroSubtitle}</p>
          </div>
        )}

        {isLoading && (
          <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-md flex flex-col items-center justify-center text-white z-40 animate-in fade-in duration-300">
             <div className="relative">
                <div className="w-16 h-16 border-4 border-white/20 border-t-emerald-400 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-emerald-400 font-black text-xs">AI</div>
             </div>
             <p className="font-black text-xl mt-6 tracking-tight uppercase">{t.loading}</p>
             <p className="text-sm text-emerald-300/80 mt-2 max-w-[200px] text-center">{t.loadingSub}</p>
          </div>
        )}
      </div>

      <div className="p-8 bg-white flex flex-col sm:flex-row gap-4">
        {!isCameraActive ? (
          <button
            onClick={startCamera}
            disabled={isLoading}
            className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 px-8 rounded-3xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-200 active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            {t.scanCamera}
          </button>
        ) : (
          <button
            onClick={capture}
            disabled={isLoading}
            className="flex-[2] bg-emerald-500 hover:bg-emerald-600 text-white font-black py-5 px-8 rounded-3xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-200 active:scale-90"
          >
            <div className="w-5 h-5 bg-white rounded-full ring-4 ring-white/30 animate-pulse"></div>
            {t.capturing}
          </button>
        )}
        
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black py-5 px-6 rounded-3xl transition-all flex items-center justify-center gap-3 active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          {t.upload}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
        {isCameraActive && (
          <button
            onClick={stopCamera}
            className="p-5 bg-rose-100 text-rose-600 rounded-3xl hover:bg-rose-200 transition-all active:scale-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />

      <style>{`
        @keyframes scan {
          0%, 100% { top: 0; }
          50% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Scanner;
