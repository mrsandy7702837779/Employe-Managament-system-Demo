import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ScanFace,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Lock,
  CameraOff
} from 'lucide-react';

export const FaceAuthDemo: React.FC = () => {
  const { setViewPortal } = useApp();
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [scanStep, setScanStep] = useState<string>('');

  const handleStartScan = () => {
    setScanState('scanning');
    setScanStep('Initializing Biometric Camera...');

    setTimeout(() => {
      setScanStep('Scanning 68 Facial Landmarks...');
    }, 1000);

    setTimeout(() => {
      setScanStep('Analyzing Liveness & Vector Embeddings...');
    }, 2000);

    setTimeout(() => {
      setScanStep('Matching against ProntoMoto Employee Registry...');
    }, 3000);

    setTimeout(() => {
      setScanState('success');
      setScanStep('Face Verified Successfully');
    }, 4000);
  };

  const handleReset = () => {
    setScanState('idle');
    setScanStep('');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e120_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e120_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-100/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-xl mx-auto w-full text-center relative z-10">
        
        {/* Top Header */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-purple-200 text-xs font-semibold text-purple-700 shadow-xs mb-4">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Simulated Biometric Authentication • No WebCam Needed</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 font-heading">
          Face Recognition Demonstration
        </h2>
        
        <p className="text-sm text-slate-600 max-w-md mx-auto mb-8">
          This interactive sandbox simulates AI face detection and biometric identity matching without requiring camera permissions.
        </p>

        {/* Animated Webcam Reticle Box */}
        <div className="relative bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden max-w-md mx-auto">
          
          {/* Simulated Webcam Viewport Frame */}
          <div className="relative aspect-square max-w-[280px] mx-auto rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center overflow-hidden shadow-inner">
            
            {/* Corner Reticle Graphics */}
            <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-purple-400 rounded-tl-sm" />
            <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-purple-400 rounded-tr-sm" />
            <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-purple-400 rounded-bl-sm" />
            <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-purple-400 rounded-br-sm" />

            {/* Privacy indicator */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-[10px] text-slate-300">
              <CameraOff className="w-3 h-3 text-slate-400" />
              <span>Camera Inactive (Simulated)</span>
            </div>

            {/* Avatar Placeholder Illustration */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-2">
                <div className={`w-28 h-28 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
                  scanState === 'scanning'
                    ? 'border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.4)] bg-purple-950/40'
                    : scanState === 'success'
                    ? 'border-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.5)] bg-emerald-950/40'
                    : 'border-slate-700 bg-slate-800'
                }`}>
                  {scanState === 'success' ? (
                    <CheckCircle2 className="w-14 h-14 text-emerald-400 animate-bounce" />
                  ) : (
                    <ScanFace className={`w-14 h-14 transition-colors ${
                      scanState === 'scanning' ? 'text-purple-400 animate-pulse' : 'text-slate-400'
                    }`} />
                  )}
                </div>

                {/* Biometric landmark overlay dots when scanning */}
                {scanState === 'scanning' && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-dashed border-purple-400/80 animate-spin" />
                  </div>
                )}
              </div>
            </div>

            {/* Animated Laser Scanning Bar */}
            {scanState === 'scanning' && (
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_15px_#c084fc] animate-scan-laser pointer-events-none" />
            )}

            {/* Scanning Status Badge */}
            <div className="absolute bottom-3 inset-x-4 text-center">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
                scanState === 'scanning'
                  ? 'bg-purple-900/90 text-purple-200 border-purple-500/40 animate-pulse'
                  : scanState === 'success'
                  ? 'bg-emerald-900/90 text-emerald-200 border-emerald-500/40'
                  : 'bg-slate-900/90 text-slate-300 border-slate-700'
              }`}>
                {scanStep || 'Ready for biometric scan'}
              </span>
            </div>
          </div>

          {/* Action Controls */}
          <div className="mt-6 space-y-3">
            {scanState === 'idle' && (
              <button
                onClick={handleStartScan}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-base shadow-sm shadow-purple-600/20 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] cursor-pointer"
              >
                <ScanFace className="w-5 h-5" />
                <span>Simulate Face Scan</span>
              </button>
            )}

            {scanState === 'scanning' && (
              <div className="py-3 px-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 text-sm font-semibold flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                <span>Processing Biometric Vectors...</span>
              </div>
            )}

            {scanState === 'success' && (
              <div className="space-y-3 animate-fade-in">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Face Verified Successfully</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => setViewPortal('admin')}
                    className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Enter Admin</span>
                  </button>
                  <button
                    onClick={() => setViewPortal('employee')}
                    className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Enter Employee</span>
                  </button>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Test Again</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
