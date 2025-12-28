import React, { useState, useEffect, useRef } from 'react';
import { 
  TOKEN_OPTIONS, 
  STANDARD_BLOOKS, 
  MYSTICAL_BLOOKS, 
  CHROMA_BLOOKS, 
  LEGENDARY_BLOOKS, 
  FAKE_USERNAMES 
} from './constants';
import { Blook, NotificationItem, ModalState } from './types';

// --- Visual Components ---

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const username = FAKE_USERNAMES[Math.floor(Math.random() * FAKE_USERNAMES.length)];
      const token = TOKEN_OPTIONS[Math.floor(Math.random() * TOKEN_OPTIONS.length)];
      const blook = [...STANDARD_BLOOKS, ...MYSTICAL_BLOOKS, ...LEGENDARY_BLOOKS][Math.floor(Math.random() * 8)];
      
      const newNotif: NotificationItem = {
        id: Date.now(),
        username,
        amount: token.amount,
        blookName: blook.name,
        blookImage: blook.image
      };

      setNotifications(prev => [...prev, newNotif]);
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotif.id));
      }, 5000); 
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-20 right-4 md:top-auto md:bottom-4 md:right-4 flex flex-col gap-3 pointer-events-none z-50 items-end">
      {notifications.map(n => (
        <div key={n.id} className="bg-white border-2 border-slate-200 rounded-lg p-3 shadow-lg flex items-center gap-3 animate-pop w-64 md:w-72 backdrop-blur-sm bg-white/95">
          <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center text-white font-black text-xl shadow-[0_3px_0_rgba(0,0,0,0.1)] shrink-0">
            {n.username.charAt(0)}
          </div>
          <div className="flex-1 overflow-hidden min-w-0">
            <div className="font-bold text-secondary text-sm truncate">{n.username}</div>
            <div className="flex items-center gap-1 text-xs text-slate-500 font-bold">
              <span className="text-green-500">+{n.amount.toLocaleString()}</span>
              <img src="https://i.ibb.co/Swxr52Fd/tokens.png" alt="Tokens" className="w-3 h-3" />
            </div>
          </div>
          <img src={n.blookImage} className="w-10 h-10 object-contain drop-shadow-sm shrink-0" alt="blook" />
        </div>
      ))}
    </div>
  );
};

interface BlooketCardProps {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  rarity?: string;
  label?: string;
}

const BlooketCard: React.FC<BlooketCardProps> = ({ selected, onClick, children, className = '', rarity, label }) => {
  // Styles for rarity borders
  const rarityColors: {[key: string]: string} = {
    Mystical: 'border-purple',
    Chroma: 'border-blue',
    Legendary: 'border-accent',
    Standard: 'border-slate-300'
  };
  
  const borderColor = rarity && rarityColors[rarity] ? rarityColors[rarity] : 'border-slate-200';
  const activeClass = selected ? 'ring-4 ring-primary ring-opacity-50 transform -translate-y-1' : '';

  return (
    <div 
      onClick={onClick}
      className={`
        bg-white rounded-xl cursor-pointer relative overflow-hidden
        border-2 ${borderColor} shadow-card hover:shadow-lg transition-all duration-200
        flex flex-col items-center justify-center p-4
        ${activeClass} ${className}
      `}
    >
      {selected && (
        <div className="absolute top-2 right-2 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-sm animate-pop z-10">
          ✓
        </div>
      )}
      {children}
      {label && (
        <div className="mt-3 font-black text-secondary text-center leading-tight">
          {label}
        </div>
      )}
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [selectedBlookId, setSelectedBlookId] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [modalState, setModalState] = useState<ModalState>('none');
  const [progress, setProgress] = useState(0);
  const [genLogs, setGenLogs] = useState<{text: string, done: boolean}[]>([]);

  const blookSectionRef = useRef<HTMLDivElement>(null);
  const verifyRef = useRef<HTMLDivElement>(null);

  const selectedToken = TOKEN_OPTIONS.find(t => t.id === selectedTokenId);
  const allBlooks = [...STANDARD_BLOOKS, ...MYSTICAL_BLOOKS, ...CHROMA_BLOOKS, ...LEGENDARY_BLOOKS];
  const selectedBlook = allBlooks.find(b => b.id === selectedBlookId);

  const handleTokenSelect = (id: string) => {
    setSelectedTokenId(id);
    setTimeout(() => {
      blookSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
  };

  const handleStart = () => {
    if (!selectedTokenId || !selectedBlookId) return;
    setModalState('username');
  };

  const startGeneration = () => {
    if (!username.trim()) return;
    setModalState('connecting');
    
    // Simulate connection flow
    setTimeout(() => {
      setModalState('generating');
      runGenerationSequence();
    }, 2000);
  };

  const runGenerationSequence = () => {
    const steps = [
      `Initializing Blooket API...`,
      `Authenticating user: ${username}...`,
      `Bypassing encryption layer...`,
      `Injecting ${selectedToken?.amount} tokens...`,
      `Unlocking blook: ${selectedBlook?.name}...`,
      `Saving data to server...`,
      `Finalizing transaction...`
    ];
    
    let currentStep = 0;
    setProgress(0);
    setGenLogs([]);

    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setGenLogs(prev => [...prev, { text: steps[currentStep], done: false }]);
        // Mark prev as done
        if (currentStep > 0) {
            setGenLogs(prev => {
                const newLogs = [...prev];
                newLogs[currentStep - 1].done = true;
                return newLogs;
            });
        }
        setProgress(Math.min(((currentStep + 1) / steps.length) * 100, 95));
        currentStep++;
      } else {
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setModalState('success');
        }, 800);
      }
    }, 1200);
  };

  const triggerLocker = () => {
    // @ts-ignore
    if (window.triggerLocker) window.triggerLocker();
  };

  return (
    <div className="min-h-screen pb-40 selection:bg-primary selection:text-white">
      <NotificationSystem />

      {/* --- HEADER --- */}
      <nav className="bg-primary shadow-btn sticky top-0 z-40 border-b-4 border-primaryDark">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-md shadow-sm">
                <img src="https://i.ibb.co/Swxr52Fd/tokens.png" alt="Logo" className="w-8 h-8 object-contain" />
            </div>
            <span className="font-black text-white text-xl md:text-2xl tracking-wide drop-shadow-md">
                Blooket Generator
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <a href="#" className="text-white font-bold hover:underline opacity-90">Home</a>
             <a href="#" className="text-white font-bold hover:underline opacity-90">Stats</a>
             <button className="bg-accent text-secondary font-black px-4 py-1.5 rounded-lg shadow-btn hover:translate-y-1 hover:shadow-none transition-all border-b-4 border-yellow-600">
                Login
             </button>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <div className="max-w-4xl mx-auto px-4 mt-12 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-secondary mb-4">
          How To Get Free Blooket Tokens & Rare Blooks 2026
        </h1>
        <p className="text-lg text-slate-500 font-semibold max-w-2xl mx-auto mb-8">
          The only working method to generate unlimited tokens and unlock Mystical, Chroma, and Legendary Blooks instantly.
        </p>
        <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-card border-2 border-slate-200">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="font-bold text-slate-600">Status: <span className="text-green-600">Online & Working</span></span>
        </div>
      </div>

      {/* --- TOKEN SECTION --- */}
      <div className="max-w-5xl mx-auto px-4 mb-20">
        <div className="flex items-center gap-4 mb-8">
            <div className="bg-primary text-white w-10 h-10 rounded-lg flex items-center justify-center font-black text-xl shadow-btn border-b-4 border-primaryDark">1</div>
            <h2 className="text-3xl font-black text-secondary">Select Token Amount</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOKEN_OPTIONS.map(token => (
                <BlooketCard
                    key={token.id}
                    selected={selectedTokenId === token.id}
                    onClick={() => handleTokenSelect(token.id)}
                    label={token.label}
                    className="py-8"
                >
                    <div className="w-24 h-24 mb-2 relative group">
                        <img 
                            src="https://i.ibb.co/Swxr52Fd/tokens.png" 
                            alt="Tokens" 
                            className="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300" 
                        />
                        {selectedTokenId === token.id && (
                            <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
                        )}
                    </div>
                    {token.recommended && (
                        <span className="absolute top-3 right-3 bg-accent text-secondary text-[10px] font-black px-2 py-1 rounded shadow-sm border-b-2 border-yellow-600 uppercase">
                            Best Value
                        </span>
                    )}
                </BlooketCard>
            ))}
        </div>
      </div>

      {/* --- BLOOKS SECTION --- */}
      <div ref={blookSectionRef} className="max-w-5xl mx-auto px-4 mb-20 scroll-mt-24">
        <div className="flex items-center gap-4 mb-8">
            <div className="bg-purple text-white w-10 h-10 rounded-lg flex items-center justify-center font-black text-xl shadow-btn border-b-4 border-fuchsia-800">2</div>
            <h2 className="text-3xl font-black text-secondary">Choose Your Free Blook</h2>
        </div>

        {/* Categories */}
        <div className="space-y-12">
            
            {/* MYSTICAL */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🧿</span>
                    <h3 className="text-2xl font-black text-purple">Mystical Blooks</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {MYSTICAL_BLOOKS.map(b => (
                        <BlooketCard 
                            key={b.id}
                            selected={selectedBlookId === b.id}
                            onClick={() => setSelectedBlookId(b.id)}
                            label={b.name}
                            rarity="Mystical"
                        >
                             <img src={b.image} className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform" alt={b.name} />
                        </BlooketCard>
                    ))}
                </div>
            </div>

            {/* CHROMA */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🌈</span>
                    <h3 className="text-2xl font-black text-blue">Chroma Blooks</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {CHROMA_BLOOKS.map(b => (
                        <BlooketCard 
                            key={b.id}
                            selected={selectedBlookId === b.id}
                            onClick={() => setSelectedBlookId(b.id)}
                            label={b.name}
                            rarity="Chroma"
                        >
                             <img src={b.image} className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform" alt={b.name} />
                        </BlooketCard>
                    ))}
                </div>
            </div>

            {/* LEGENDARY */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🧨</span>
                    <h3 className="text-2xl font-black text-accent">Legendary Blooks</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {LEGENDARY_BLOOKS.map(b => (
                        <BlooketCard 
                            key={b.id}
                            selected={selectedBlookId === b.id}
                            onClick={() => setSelectedBlookId(b.id)}
                            label={b.name}
                            rarity="Legendary"
                        >
                             <img src={b.image} className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform" alt={b.name} />
                        </BlooketCard>
                    ))}
                </div>
            </div>

        </div>
      </div>

      {/* --- RARITY RANKING PANEL --- */}
      <div className="max-w-4xl mx-auto px-4 mb-24">
         <div className="bg-white rounded-2xl border-4 border-slate-200 shadow-card p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
                <img src="https://i.ibb.co/Swxr52Fd/tokens.png" className="w-40" alt="bg" />
            </div>
            
            <h3 className="text-2xl font-black text-secondary text-center mb-8 flex items-center justify-center gap-2">
                🏆 Blook Rarity Ranking 2026
            </h3>

            <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-purple/10 rounded-xl border-2 border-purple/20">
                    <div className="bg-purple text-white font-black px-3 py-1 rounded shadow-sm text-sm self-start md:self-center">#1 MYSTICAL</div>
                    <div className="flex-1 font-bold text-secondary text-sm md:text-base">
                        Spooky Ghost, Tim the Alien, Rainbow Astronaut
                    </div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-blue/10 rounded-xl border-2 border-blue/20">
                    <div className="bg-blue text-white font-black px-3 py-1 rounded shadow-sm text-sm self-start md:self-center">#2 CHROMA</div>
                    <div className="flex-1 font-bold text-secondary text-sm md:text-base">
                        Rainbow Panda, Lovely Frog, Haunted Pumpkin, Lucky Frog
                    </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-accent/10 rounded-xl border-2 border-accent/20">
                    <div className="bg-accent text-secondary font-black px-3 py-1 rounded shadow-sm text-sm self-start md:self-center">#3 LEGENDARY</div>
                    <div className="flex-1 font-bold text-secondary text-sm md:text-base">
                        Megalodon, Mega Bot, Baby Shark, King of Hearts
                    </div>
                </div>
            </div>
         </div>

         {/* STATIC START BUTTON FOR DESKTOP */}
         <div className="hidden md:flex justify-center mt-12">
            <button
                onClick={handleStart}
                disabled={!selectedTokenId || !selectedBlookId}
                className={`
                    px-12 py-5 rounded-2xl font-black text-2xl shadow-btn transition-all
                    ${(!selectedTokenId || !selectedBlookId) 
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                        : 'bg-green text-white hover:bg-[#00e072] hover:-translate-y-1 hover:shadow-lg border-b-8 border-[#009e50] active:translate-y-1 active:border-b-4'}
                `}
            >
                Start Generator Now
            </button>
         </div>
      </div>

      {/* --- FLOATING ACTION BAR (MOBILE OPTIMIZED) --- */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-4 border-slate-200 p-4 z-30 md:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <div className="max-w-5xl mx-auto flex flex-col gap-3">
             {selectedToken && selectedBlook ? (
                <div className="text-center text-xs font-bold text-secondary">
                    Generating <span className="text-primary">{selectedToken.label}</span> + <span className="text-purple">{selectedBlook.name}</span>
                </div>
             ) : (
                <div className="text-center text-xs font-bold text-slate-400">
                    Select a token amount and a blook
                </div>
             )}
            <button
                onClick={handleStart}
                disabled={!selectedTokenId || !selectedBlookId}
                className={`
                    w-full py-4 rounded-xl font-black text-xl shadow-btn transition-all
                    ${(!selectedTokenId || !selectedBlookId) 
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed border-b-4 border-slate-400' 
                        : 'bg-green text-white hover:bg-[#00e072] border-b-4 border-[#009e50] active:border-b-0 active:translate-y-1'}
                `}
            >
                Start Generator
            </button>
        </div>
      </div>

      {/* --- MODALS --- */}
      {modalState !== 'none' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 modal-backdrop animate-fade-in">
           
           <div className="bg-white w-full max-w-[500px] rounded-2xl shadow-2xl overflow-hidden relative animate-pop border-4 border-slate-200">
             
             {/* Header Pattern */}
             <div className="h-4 bg-primary w-full"></div>

             {/* CLOSE BTN */}
             {modalState === 'username' && (
                <button 
                    onClick={() => setModalState('none')}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold text-2xl leading-none"
                >
                    &times;
                </button>
             )}

             <div className="p-8 text-center">
                
                {/* 1. USERNAME */}
                {modalState === 'username' && (
                    <>
                        <h3 className="text-3xl font-black text-secondary mb-2">Who are you?</h3>
                        <p className="text-slate-500 font-bold mb-8">Enter your Blooket username to receive rewards.</p>
                        
                        <div className="relative mb-8">
                            <input 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-100 border-2 border-slate-300 rounded-xl px-4 py-4 font-black text-xl text-center text-secondary focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                placeholder="Username"
                                autoFocus
                            />
                        </div>

                        <button 
                            onClick={startGeneration}
                            className="w-full bg-primary text-white font-black py-4 rounded-xl text-xl shadow-btn hover:shadow-lg hover:-translate-y-1 transition-all border-b-4 border-primaryDark"
                        >
                            Connect
                        </button>
                    </>
                )}

                {/* 2. CONNECTING / GENERATING */}
                {(modalState === 'connecting' || modalState === 'generating') && (
                    <>
                        <div className="mb-6 flex justify-center">
                            <div className="w-16 h-16 border-4 border-slate-200 border-t-primary rounded-full animate-spin"></div>
                        </div>
                        <h3 className="text-2xl font-black text-secondary mb-6">
                            {modalState === 'connecting' ? 'Connecting to Servers...' : 'Generating Resources...'}
                        </h3>
                        
                        {/* Progress Bar */}
                        <div className="w-full h-6 bg-slate-200 rounded-full overflow-hidden mb-6 relative shadow-inner">
                            <div 
                                className="h-full bg-gradient-to-r from-primary to-blue transition-all duration-300 ease-out flex items-center justify-center"
                                style={{ width: `${progress}%` }}
                            >
                                <div className="w-full h-full opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgMjBMMjAgMEgwTTAgMEwyMCAyMEgyMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwKSIvPjwvc3ZnPg==')] animate-[shine_1s_linear_infinite]"></div>
                            </div>
                        </div>

                        {/* Logs */}
                        <div className="bg-slate-50 rounded-lg p-4 h-32 overflow-y-auto border-2 border-slate-100 text-left space-y-2 custom-scroll">
                            {genLogs.map((log, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm font-bold text-slate-600">
                                    <span className={log.done ? "text-green-500" : "text-slate-300"}>
                                        {log.done ? "✓" : "•"}
                                    </span>
                                    {log.text}
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {/* 3. SUCCESS / VERIFY */}
                {(modalState === 'success' || modalState === 'verify') && (
                    <>
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                             <span className="text-4xl">🎉</span>
                        </div>
                        <h3 className="text-3xl font-black text-secondary mb-2">Almost Done!</h3>
                        <p className="text-slate-500 font-bold mb-8">
                            Your tokens and blook are ready to be injected. Please complete the human verification to finalize the process.
                        </p>

                        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-8">
                            <div className="flex items-center justify-between font-bold text-slate-700 mb-2">
                                <span>Injecting to:</span>
                                <span className="text-primary">{username}</span>
                            </div>
                            <div className="flex items-center justify-between font-bold text-slate-700">
                                <span>Items:</span>
                                <span>{selectedToken?.amount} Tokens + {selectedBlook?.name}</span>
                            </div>
                        </div>

                        <button 
                            onClick={triggerLocker}
                            className="w-full bg-red text-white font-black py-4 rounded-xl text-xl shadow-btn hover:shadow-lg hover:-translate-y-1 transition-all border-b-4 border-rose-700 animate-pulse"
                        >
                            Verify & Unlock Now
                        </button>
                    </>
                )}

             </div>
           </div>

        </div>
      )}

    </div>
  );
};

export default App;