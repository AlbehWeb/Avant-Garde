import React, { useState, useRef, useEffect } from 'react';
import { 
  Fingerprint, 
  ArrowRight, 
  Smile, 
  Meh, 
  Frown, 
  Zap, 
  Activity, 
  Trophy, 
  Users,
  CheckCircle,
  Brain,
  Rocket,
  Camera,
  RefreshCcw,
  Aperture
} from 'lucide-react';
import { UserProfile } from '../types';

interface IntroExperienceProps {
  onComplete: (user: UserProfile, mood: number, photo: string | null) => void;
}

const MOCK_USER: UserProfile = {
  id: 1,
  full_name: "Alex Executive",
  email: "alex@synergy.os",
  executive_role: "CEO",
  department: "Executive"
};

const COLLEAGUES = [
    { name: "Sarah Chen", role: "Product", avatar: "SC" },
    { name: "Tony Stark", role: "Engineering", avatar: "TS" },
    { name: "Lucia Mendez", role: "Marketing", avatar: "LM" }
];

const IntroExperience: React.FC<IntroExperienceProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'login' | 'camera' | 'mood' | 'game' | 'sync'>('login');
  const [mood, setMood] = useState<number>(0);
  const [selectedRival, setSelectedRival] = useState<number>(0);
  const [gameAnswer, setGameAnswer] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  // Initialize Camera when entering camera step
  useEffect(() => {
    if (step === 'camera') {
      startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [step]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      // Skip camera if access denied
      setTimeout(() => setStep('mood'), 1000);
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        // Set canvas dimensions to match video
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        
        // Draw video frame to canvas
        context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
        
        // Convert to base64
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setPhoto(dataUrl);
      }
    }
  };

  const retakePhoto = () => {
    setPhoto(null);
  };

  const confirmPhoto = () => {
    stopCamera();
    setStep('mood');
  };

  // Step 1: Login Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth delay
    setTimeout(() => setStep('camera'), 500);
  };

  // Step 2: Mood Selection
  const handleMoodSelect = (score: number) => {
    setMood(score);
    setTimeout(() => setStep('game'), 400);
  };

  // Step 3: Game Logic
  const handleGameSubmit = (answerIdx: number) => {
    setGameAnswer(answerIdx);
    // Simulate checking answer and syncing
    setTimeout(() => setStep('sync'), 1000);
  };

  // Step 4: Final Sync
  const finishIntro = () => {
    onComplete(MOCK_USER, mood, photo);
  };

  if (step === 'sync') {
      setTimeout(finishIntro, 2500);
      return (
          <div className="h-screen w-full bg-[#020617] flex flex-col items-center justify-center text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#020617] to-black"></div>
               <div className="z-10 flex flex-col items-center">
                   <div className="relative w-24 h-24 mb-6">
                       <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-transparent border-b-purple-500 border-l-transparent animate-spin"></div>
                       <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-emerald-500 border-b-transparent border-l-cyan-500 animate-spin-reverse opacity-70"></div>
                       <Rocket className="absolute inset-0 m-auto text-white animate-pulse" size={32} />
                   </div>
                   <h2 className="text-2xl font-bold mb-2 tracking-tight">Syncing Neural Link...</h2>
                   <p className="text-slate-400 text-sm font-mono">Updating Mood Board & Leaderboards</p>
               </div>
          </div>
      );
  }

  return (
    <div className="h-screen w-full bg-[#0f172a] flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
      </div>

      <div className="z-10 w-full max-w-md p-8">
        
        {/* STEP 1: LOGIN */}
        {step === 'login' && (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-fade-in">
                <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/50">
                        <Fingerprint className="text-white w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Synergy<span className="text-indigo-400">OS</span></h1>
                    <p className="text-slate-400 text-sm mt-1">Secure Executive Login</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <input 
                            type="email" 
                            placeholder="Identity (Email)" 
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <input 
                            type="password" 
                            placeholder="Passkey" 
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-indigo-900/20 flex items-center justify-center group"
                    >
                        Initialize System <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            </div>
        )}

        {/* STEP 1.5: CAMERA */}
        {step === 'camera' && (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-fade-in text-center">
                 <div className="flex items-center justify-center gap-2 mb-4">
                    <Camera className="text-indigo-400 w-5 h-5" />
                    <h2 className="text-xl font-bold text-white">Daily Verification</h2>
                 </div>
                 
                 <div className="relative w-64 h-64 mx-auto mb-6 bg-black rounded-full overflow-hidden border-4 border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                    {!photo ? (
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        muted 
                        className="w-full h-full object-cover transform scale-x-[-1]" 
                      />
                    ) : (
                      <img src={photo} alt="Captured" className="w-full h-full object-cover transform scale-x-[-1]" />
                    )}
                    <canvas ref={canvasRef} className="hidden" />
                    
                    {/* Scanner Overlay UI */}
                    <div className="absolute inset-0 pointer-events-none">
                       <div className="absolute top-1/2 left-0 w-full h-0.5 bg-indigo-500/50 animate-scan"></div>
                       <div className="absolute inset-4 border-2 border-white/20 rounded-full border-dashed animate-spin-slow"></div>
                    </div>
                 </div>

                 <div className="flex justify-center gap-4">
                    {!photo ? (
                      <button 
                        onClick={capturePhoto}
                        className="bg-white text-slate-900 hover:bg-slate-200 font-bold py-3 px-8 rounded-full transition-all shadow-lg flex items-center gap-2"
                      >
                        <Aperture size={18} /> Capture ID
                      </button>
                    ) : (
                      <>
                        <button 
                          onClick={retakePhoto}
                          className="bg-slate-800 text-white hover:bg-slate-700 font-medium py-3 px-6 rounded-lg transition-all border border-slate-600 flex items-center gap-2"
                        >
                          <RefreshCcw size={16} /> Retake
                        </button>
                        <button 
                          onClick={confirmPhoto}
                          className="bg-indigo-600 text-white hover:bg-indigo-500 font-bold py-3 px-8 rounded-lg transition-all shadow-lg shadow-indigo-900/30 flex items-center gap-2"
                        >
                          Confirm <CheckCircle size={16} />
                        </button>
                      </>
                    )}
                 </div>
                 <p className="text-[10px] text-slate-500 mt-4">Biometric verification for mood board accuracy.</p>
            </div>
        )}

        {/* STEP 2: MOOD CHECK */}
        {step === 'mood' && (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-fade-in text-center">
                 <h2 className="text-xl font-bold text-white mb-2">Energy Check-in</h2>
                 <p className="text-slate-400 text-sm mb-8">How are you feeling today, Alex?</p>
                 
                 <div className="grid grid-cols-3 gap-4 mb-8">
                     <button onClick={() => handleMoodSelect(100)} className="flex flex-col items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700 hover:bg-emerald-500/20 hover:border-emerald-500 transition-all group">
                         <Zap className="w-8 h-8 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                         <span className="text-xs font-bold text-slate-300">Charged</span>
                     </button>
                     <button onClick={() => handleMoodSelect(75)} className="flex flex-col items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700 hover:bg-blue-500/20 hover:border-blue-500 transition-all group">
                         <Smile className="w-8 h-8 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                         <span className="text-xs font-bold text-slate-300">Good</span>
                     </button>
                     <button onClick={() => handleMoodSelect(50)} className="flex flex-col items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700 hover:bg-amber-500/20 hover:border-amber-500 transition-all group">
                         <Meh className="w-8 h-8 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
                         <span className="text-xs font-bold text-slate-300">Neutral</span>
                     </button>
                     <button onClick={() => handleMoodSelect(25)} className="col-start-2 flex flex-col items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700 hover:bg-rose-500/20 hover:border-rose-500 transition-all group">
                         <Activity className="w-8 h-8 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
                         <span className="text-xs font-bold text-slate-300">Stressed</span>
                     </button>
                 </div>
                 <p className="text-[10px] text-slate-500">This data helps HR optimize team workload.</p>
            </div>
        )}

        {/* STEP 3: GAMIFICATION */}
        {step === 'game' && (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center">
                        <Trophy className="text-yellow-400 w-5 h-5 mr-2" /> Daily Challenge
                    </h2>
                    <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded border border-indigo-500/30">+50 XP</span>
                </div>

                <div className="mb-6">
                    <p className="text-sm text-slate-300 mb-3">Choose an opponent:</p>
                    <div className="flex gap-3">
                        {COLLEAGUES.map((col, idx) => (
                            <div 
                                key={idx} 
                                onClick={() => setSelectedRival(idx)}
                                className={`flex-1 p-2 rounded-lg border cursor-pointer transition-all ${selectedRival === idx ? 'bg-indigo-600 border-indigo-400' : 'bg-slate-800 border-slate-700 opacity-60 hover:opacity-100'}`}
                            >
                                <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center font-bold text-xs mx-auto mb-1">
                                    {col.avatar}
                                </div>
                                <p className="text-[10px] text-center text-white truncate">{col.name}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 mb-6">
                    <h3 className="text-sm font-bold text-white mb-4 flex items-center"><Brain className="w-4 h-4 mr-2 text-pink-400" /> Trivia: Corporate Strategy</h3>
                    <p className="text-xs text-slate-300 mb-4">What is the primary target sector for Q3 expansion according to the latest Daily Brief?</p>
                    
                    <div className="space-y-2">
                        {['Fintech & Web3', 'Agricultural Infra', 'Retail Consumer Goods'].map((opt, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleGameSubmit(idx)}
                                className={`w-full text-left p-3 rounded-lg text-xs font-medium border transition-all flex justify-between items-center
                                    ${gameAnswer === idx 
                                        ? idx === 0 
                                            ? 'bg-green-500/20 border-green-500 text-green-300' 
                                            : 'bg-red-500/20 border-red-500 text-red-300'
                                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white'
                                    }`}
                            >
                                {opt}
                                {gameAnswer === idx && (idx === 0 ? <CheckCircle size={14} /> : <span className="text-[10px]">Wrong</span>)}
                            </button>
                        ))}
                    </div>
                </div>
                
                {gameAnswer !== null && (
                     <div className="text-center animate-fade-in">
                         <p className="text-xs text-slate-400 mb-1">Results sent to Leaderboard</p>
                         <p className="text-[10px] text-indigo-400">You vs {COLLEAGUES[selectedRival].name}</p>
                     </div>
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default IntroExperience;