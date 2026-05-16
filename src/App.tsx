import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Gift, 
  Cake, 
  Scissors, 
  Calendar, 
  Sparkles, 
  Music,
  ChevronRight,
  Flame,
  Ticket,
  Mail,
  Smile,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Home,
  MessageCircleHeart,
  Image as ImageIcon,
  PartyPopper,
  Copy,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// --- Components ---

const BackgroundConfetti = () => {
  useEffect(() => {
    const duration = 15 * 1000;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      confetti({ ...defaults, particleCount: 2, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount: 2, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: '110vh', 
            x: `${Math.random() * 100}vw`,
            scale: Math.random() * 0.5 + 0.5,
            rotate: Math.random() * 360 
          }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            y: '-10vh',
            rotate: Math.random() * 360 + 360
          }}
          transition={{ 
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          className="absolute text-pink-200/40 select-none"
        >
          {i % 3 === 0 ? <Heart fill="currentColor" size={24} /> : i % 3 === 1 ? <Sparkles fill="currentColor" size={24} /> : <span className="text-2xl">🌸</span>}
        </motion.div>
      ))}
    </div>
  );
};

const MusicPlayer = ({ autoPlay }: { autoPlay: boolean }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Updated to a more birthday-appropriate instrumental track
  const audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"; 

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }
  }, [autoPlay]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border-2 border-pink-100 flex items-center gap-4 min-w-[280px]">
      <audio ref={audioRef} src={audioUrl} loop />
      <button 
        onClick={togglePlay}
        className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg shrink-0"
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} fill="currentColor" />}
      </button>
      
      <div className="flex-1">
        <div className="text-[10px] uppercase font-black text-pink-400 tracking-wider mb-1 flex items-center gap-1">
          <Music size={10} className={isPlaying ? "animate-bounce" : ""} />
          Shraddha's Birthday Vibe
        </div>
        <div className="flex items-center gap-2">
          {volume === 0 ? <VolumeX size={14} className="text-pink-300" /> : <Volume2 size={14} className="text-pink-300" />}
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume} 
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVolume(val);
              if (audioRef.current) audioRef.current.volume = val;
            }}
            className="w-full h-1 bg-pink-100 rounded-lg appearance-none cursor-pointer accent-pink-500"
          />
        </div>
      </div>
    </div>
  );
};

const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-3 justify-center">
      {[
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.minutes },
        { label: 'Secs', value: timeLeft.seconds },
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-md text-pink-600 rounded-xl w-14 h-14 flex items-center justify-center text-xl font-black shadow-lg border-2 border-pink-50">
            {String(item.value).padStart(2, '0')}
          </div>
          <span className="text-[10px] mt-1 font-black text-pink-400 uppercase tracking-tighter">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const Sticker = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
    className={`bg-white p-3 rounded-2xl shadow-xl border-2 border-pink-50 cursor-pointer flex items-center justify-center ${className}`}
  >
    {children}
  </motion.div>
);

const ToasterCard = () => {
  const [isPopped, setIsPopped] = useState(false);
  const daysInMonth = 31;
  const startOffset = 5; // Friday, May 1st 2026

  return (
    <div className="relative w-full max-w-[280px] h-64 mx-auto cursor-pointer flex flex-col justify-end" onClick={() => setIsPopped(!isPopped)}>
      <AnimatePresence>
        {isPopped && (
          <motion.div 
            initial={{ y: 20, opacity: 0, scale: 0.8 }}
            animate={{ y: -20, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.8 }}
            className="absolute top-0 left-0 right-0 bg-white p-4 rounded-2xl border-4 border-pink-100 shadow-2xl z-20"
          >
            <div className="text-sm text-pink-500 font-black uppercase tracking-widest text-center mb-2">MAY 2026</div>
            <div className="grid grid-cols-7 gap-1">
              {['S','M','T','W','T','F','S'].map((d, i) => (
                <div key={`${d}-${i}`} className="text-[8px] font-black text-slate-300 text-center">{d}</div>
              ))}
              {Array.from({ length: startOffset }).map((_, i) => <div key={`off-${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isBirthday = day === 17;
                return (
                  <div key={day} className={`text-[10px] flex items-center justify-center w-6 h-6 rounded-full transition-colors ${isBirthday ? 'bg-rose-500 text-white font-black scale-125 shadow-lg shadow-rose-200' : 'text-slate-500 hover:bg-pink-50'}`}>
                    {day}
                  </div>
                );
              })}
            </div>
            <div className="text-xs mt-3 font-black text-rose-500 text-center animate-pulse tracking-tight">SAVE THE DATE: MAY 17</div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="relative bg-slate-100 h-40 rounded-[2rem] border-8 border-slate-200 shadow-2xl overflow-hidden group">
         <div className="absolute top-8 left-8 right-8 h-2 bg-slate-800 rounded-full opacity-20 shadow-inner" />
         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full border-8 border-slate-200 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <div className={`w-6 h-6 rounded-full transition-colors ${isPopped ? 'bg-green-400' : 'bg-rose-400'}`} />
         </div>
         <div className="absolute top-1/2 left-8 text-slate-300 font-black text-[10px] uppercase tracking-widest">Toaster.v1</div>
      </div>
    </div>
  );
};

const GiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF69B4', '#FFD700', '#FFFFFF']
      });
    }
  };

  return (
    <div className="relative w-full h-80 flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl border-4 border-white shadow-xl my-4 overflow-hidden group">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div 
            key="closed"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            onClick={toggleOpen}
            className="cursor-pointer relative z-10 p-12"
          >
            <div className="w-40 h-40 bg-rose-500 rounded-2xl relative shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-full bg-yellow-400/80" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-full bg-yellow-400/80" />
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex -gap-1">
                <div className="w-12 h-12 rounded-full border-8 border-yellow-500 bg-transparent rotate-45" />
                <div className="w-12 h-12 rounded-full border-8 border-yellow-500 bg-transparent -rotate-45" />
              </div>
            </div>
            <div className="mt-8 text-center font-black text-rose-500 text-lg group-hover:scale-110 transition-transform flex items-center justify-center gap-2">
              <Sparkles className="animate-spin text-yellow-500" />
              OPEN ME!
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="open"
            initial={{ y: 50, opacity: 0, scale: 0.5 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            className="text-center p-8 w-full"
          >
            <div className="text-7xl mb-6 drop-shadow-lg">✨🐻✨</div>
            <h3 className="text-3xl font-black text-rose-600 mb-4 font-serif">A GIANT BEAR HUG!</h3>
            <p className="text-rose-400 text-lg italic font-medium leading-relaxed mb-6">
              "Since I can't be there to give you a hug in person, 
              here is a giant virtual one! You are so loved, Shraddha."
            </p>
            <button 
              onClick={() => setIsOpen(false)}
              className="bg-white px-6 py-2 rounded-full text-xs font-black text-pink-400 shadow-lg border-2 border-pink-50 hover:bg-pink-100 transition-colors"
            >
              Pack it back
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [currentStep, setCurrentStep] = useState<'cover' | 'scrapbook'>('cover');
  const [activeTab, setActiveTab] = useState(0);
  const [isCutting, setIsCutting] = useState(false);
  const [copied, setCopied] = useState(false);
  const targetDate = new Date('2026-05-17T00:00:00');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCut = () => {
    setIsCutting(true);
    setTimeout(() => {
      setCurrentStep('scrapbook');
      confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  const tabs = [
    { 
      id: 'home', 
      label: 'Intro', 
      icon: <Home size={18}/>,
      content: (
        <div className="space-y-10 text-center py-6">
           <motion.div 
              animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="inline-block bg-white p-6 rounded-full shadow-2xl border-4 border-pink-50"
            >
              <Cake className="w-32 h-32 text-pink-500" strokeWidth={1} />
            </motion.div>
            
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-pink-600 font-serif leading-tight">It's Your Month, <br/>Shraddha!</h2>
              <div className="bg-white/40 backdrop-blur-sm p-6 rounded-3xl border-2 border-white inline-block">
                <p className="text-pink-400 font-black text-xs uppercase tracking-widest mb-4">Countdown to May 17</p>
                <CountdownTimer targetDate={targetDate} />
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
               <Sticker className="rotate-3">
                 <PartyPopper className="text-rose-400" />
               </Sticker>
               <Sticker className="-rotate-6">
                 <Heart className="text-rose-500 fill-rose-500" />
               </Sticker>
               <Sticker className="rotate-12">
                 <Sparkles className="text-yellow-400" />
               </Sticker>
            </div>
        </div>
      )
    },
    { 
      id: 'msg', 
      label: 'Letter', 
      icon: <MessageCircleHeart size={18}/>,
      content: (
        <div className="space-y-8 py-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl border-2 border-pink-50 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-pink-100 rounded-bl-[100%] opacity-20" />
             <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3 text-pink-600 font-black italic">
                   <Mail className="w-6 h-6 animate-pulse" />
                   <span className="text-xl">Dearest Shraddha,</span>
                </div>
                <button 
                  onClick={() => handleCopy(`Dearest Shraddha,\n\nI don't really know how to put into words what you mean to me, but I'll try. You're one of those people who make life feel bright. A best friend... you remind me of how special today is. Not just because it's your birthday, but because of the way you exist in this world.\n\nI hope this year brings you quiet confidence, unexpected happiness, and moments where you pause and think "Yes... this is what I prayed for". You deserve every bit of magic coming your way.\n\n— With lots of love! ❤️`)}
                  className="p-2 hover:bg-pink-50 rounded-full transition-colors relative group"
                  title="Copy Letter"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Check className="w-5 h-5 text-green-500" />
                        <span className="absolute -top-8 right-0 bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Copied!</span>
                      </motion.div>
                    ) : (
                      <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Copy className="w-5 h-5 text-pink-400 group-hover:text-pink-600" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
             </div>
             <p className="text-lg leading-relaxed text-slate-600 font-medium font-serif italic first-letter:text-5xl first-letter:font-black first-letter:text-pink-500 first-letter:mr-3 first-letter:float-left">
                I don't really know how to put into words what you mean to me, but I'll try. 
                You're one of those people who make life feel bright. A best friend... 
                you remind me of how special today is. Not just because it's your birthday, 
                but because of the way you exist in this world.
                <br/><br/>
                I hope this year brings you quiet confidence, unexpected happiness, and moments 
                where you pause and think "Yes... this is what I prayed for". You deserve every bit of magic coming your way.
             </p>
             <div className="mt-8 pt-6 border-t-2 border-pink-50 flex justify-end">
                <p className="text-xl font-black text-pink-500 italic">— With lots of love! ❤️</p>
             </div>
          </div>
        </div>
      )
    },
    { 
        id: 'gifts', 
        label: 'Gifts', 
        icon: <Gift size={18}/>,
        content: (
          <div className="space-y-8 py-4">
             <div className="text-center">
                <h3 className="text-2xl font-black text-pink-600 uppercase tracking-tighter">Your Digital Surprises</h3>
                <p className="text-pink-400 text-sm italic">Tap on the boxes to reveal what's inside!</p>
             </div>
             <GiftBox />
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-3xl shadow-lg border-2 border-pink-50 flex flex-col items-center gap-2 text-center">
                   <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center text-rose-500">
                      <Ticket size={24} />
                   </div>
                   <span className="text-[10px] font-black text-slate-400 uppercase">Energy Pass</span>
                   <div className="text-xs font-bold text-slate-600">Unlimited Smiles</div>
                </div>
                <div className="bg-white p-4 rounded-3xl shadow-lg border-2 border-pink-50 flex flex-col items-center gap-2 text-center">
                   <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center text-blue-500">
                      <Smile size={24} />
                   </div>
                   <span className="text-[10px] font-black text-slate-400 uppercase">Voucher</span>
                   <div className="text-xs font-bold text-slate-600">One Free Treat</div>
                </div>
             </div>
          </div>
        )
      },
      { 
        id: 'save', 
        label: 'Save Date', 
        icon: <Calendar size={18}/>,
        content: (
          <div className="space-y-8 py-4 text-center">
             <h3 className="text-2xl font-black text-pink-600 uppercase tracking-tighter">Mark Your Calendar</h3>
             <p className="text-pink-400 text-sm italic mb-10">Click the toaster to see the magic day!</p>
             <ToasterCard />
             <div className="mt-12 bg-rose-500 p-6 rounded-3xl text-white shadow-2xl rotate-2">
                <div className="flex justify-between items-center mb-4 text-left">
                   <div className="font-black text-xs opacity-70">BIRTHDAY ACCESS PASS</div>
                   <div className="w-8 h-8 rounded-full bg-white/20" />
                </div>
                <div className="flex items-end justify-between text-left">
                   <div>
                      <div className="text-2xl font-black tracking-tighter">SHRADDHA J.</div>
                      <div className="text-[10px] font-bold opacity-80">MAY 17TH SPECIAL EDITION</div>
                   </div>
                   <div className="text-3xl">🍒</div>
                </div>
             </div>
          </div>
        )
      },
      { 
        id: 'stickers', 
        label: 'Wishes', 
        icon: <PartyPopper size={18}/>,
        content: (
          <div className="space-y-6 py-4">
             <div className="grid grid-cols-2 gap-4">
                {[
                  "May your day be filled with cake and love!",
                  "Sparkle like the star you are!",
                  "Stay cute, stay awesome, stay you!",
                  "Cheers to another year of magic!",
                  "Happiest Birthday to the best person ever!",
                  "Wishing you endless joy and smiles!"
                ].map((wish, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                    className={`p-6 rounded-3xl shadow-xl border-2 flex items-center justify-center text-center ${
                      i % 3 === 0 ? 'bg-pink-50 border-pink-100 text-pink-600' : 
                      i % 3 === 1 ? 'bg-rose-50 border-rose-100 text-rose-600' :
                      'bg-orange-50 border-orange-100 text-orange-600'
                    }`}
                  >
                    <p className="text-xs font-black uppercase leading-tight italic">{wish}</p>
                  </motion.div>
                ))}
             </div>
          </div>
        )
      },
      { 
        id: 'confession', 
        label: 'Heart', 
        icon: <Heart size={18} fill="currentColor" />,
        content: (
          <div className="space-y-8 py-4">
             <div className="bg-white/80 p-8 rounded-3xl shadow-2xl border-2 border-pink-100 relative">
                <div className="absolute -top-4 -left-4 text-4xl">💭</div>
                <p className="text-sm md:text-base leading-8 text-slate-600 font-medium font-serif italic whitespace-pre-line">
                  "Mai hamesha chahta tha ki mai tumhare saath rahu, har moment ko tumhare saath jeeyun… but shayad humari kismat me vo nahi tha...
                  Par ek baat hamesha sach rahegi — maine tumhari khushi hamesha dil se chahi hai, aur jo feelings meri tumhare liye thi, woh kabhi jhooth nahi thi... Shayad ab bahot late ho gaya hai ye sab kehne ke liye… phir bhi dil se sorry....

                  Mujhe maaf kar dena agar maine tumhara dil dukhaya ho...Mai tumse lada bhi sirf isliye kyunki mai tumhe khona nahi chahta tha..Mai chahta tha ki tum har haal me mere saath raho… shayad isi wajah se kabhi kabhi selfish bhi ho gaya. But trust me, maine kabhi tumhara bura nahi chaha.....

                  Sach kahun toh maine socha tha ki iss baar tumhara birthday hum saath celebrate karenge, ek achi si memory banayenge… but shayad woh bhi meri kismat me nahi tha....

                  Phir bhi, aaj ke din main bas itna chahta hu ki tum hamesha khush raho. Tumhari life me bahut success aaye, tumhe vo sab mile jo tum deserve karti ho. Jo bhi tumhare saath rahe, woh tumhe hamesha samjhe, respect kare aur kabhi hurt na kare.....-

                  Happy Birthday ❤️~
                  Take care of yourself… and thank you for being such a beautiful part of my life, chahe thode waqt ke liye hi sahi. "
                </p>
                <div className="mt-8 pt-4 border-t border-pink-50 text-right">
                   <p className="text-xl font-black text-pink-500 font-serif italic">Thinking of you...</p>
                </div>
             </div>
          </div>
        )
      }
  ];

  return (
    <div className="min-h-screen bg-[#fffafa] font-sans text-slate-800 selection:bg-pink-100 p-4 md:p-8 flex items-center justify-center overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        {currentStep === 'cover' ? (
          <motion.div 
            key="cover"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, rotateY: 90 }}
            className="w-full max-w-md bg-white rounded-[3rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.1)] overflow-hidden border-8 border-white relative"
          >
            <div className="p-12 text-center bg-gradient-to-b from-rose-50 to-white min-h-[550px] flex flex-col justify-center items-center relative gap-8">
              <motion.div 
                animate={isCutting ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
                className="relative"
              >
                  <div className="absolute inset-0 bg-pink-100 blur-3xl opacity-30 rounded-full animate-pulse" />
                  <Cake className="w-48 h-48 text-pink-500 relative z-10" strokeWidth={1} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-20">
                    <Heart className="w-8 h-8 text-rose-400 fill-rose-400 drop-shadow-lg" />
                    <div className="text-white font-black text-2xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.2)]">SHRADDHA</div>
                  </div>
              </motion.div>
              
              <div className="space-y-2 z-10">
                <h1 className="text-4xl font-black text-pink-600 tracking-tighter">B-DAY MAGIC</h1>
                <p className="text-pink-400 font-black italic text-sm uppercase tracking-widest">Est. May 17, 2026</p>
              </div>

              <motion.button
                onClick={handleCut}
                disabled={isCutting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-pink-500 hover:bg-pink-600 text-white font-black py-5 px-10 rounded-[2rem] shadow-[0_15px_30px_-5px_rgba(236,72,153,0.4)] flex items-center gap-3 transition-all disabled:opacity-50"
              >
                {isCutting ? (
                  <motion.div animate={{ rotate: [0, 180, 360] }} transition={{ repeat: Infinity, duration: 1 }}>
                     <Scissors size={24} />
                  </motion.div>
                ) : (
                  <Scissors size={24} />
                )}
                <span className="uppercase tracking-widest text-sm">Cut Open!</span>
              </motion.button>
              
              {/* Decorative Ribbon */}
              <div className="absolute top-0 right-12 w-1 h-32 bg-rose-500/20 shadow-sm" />
              <div className="absolute top-32 right-8 w-16 h-16 bg-rose-400 rounded-full blur-2xl opacity-20" />
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="scrapbook"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-5xl bg-white/40 backdrop-blur-xl rounded-[3rem] shadow-2xl border-4 border-white flex flex-col md:flex-row overflow-hidden min-h-[600px] h-full"
          >
            <BackgroundConfetti />
            
            {/* Sidebar Navigation */}
            <nav className="w-full md:w-24 bg-white/60 p-4 flex md:flex-col items-center justify-between md:justify-center gap-4 border-b md:border-b-0 md:border-r border-white/40 overflow-x-auto no-scrollbar shrink-0">
               {tabs.map((tab, i) => (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(i)}
                   className={`p-4 rounded-3xl transition-all flex flex-col items-center gap-1 min-w-[64px] ${activeTab === i ? 'bg-pink-500 text-white shadow-lg scale-110' : 'text-pink-300 hover:bg-pink-50'}`}
                 >
                   {tab.icon}
                   <span className="text-[10px] font-black uppercase tracking-tighter">{tab.label}</span>
                 </button>
               ))}
            </nav>

            {/* Main Content Area */}
            <main className="flex-1 p-6 md:p-12 relative flex flex-col overflow-hidden">
              {/* Header inside scrapbook */}
              <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                 <div className="hidden md:flex gap-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                    <div className="w-3 h-3 bg-green-400 rounded-full" />
                 </div>
                 <div className="w-full md:w-auto">
                   <MusicPlayer autoPlay={true} />
                 </div>
              </div>

              {/* Tab Content with Animation */}
              <div className="flex-1 relative overflow-y-auto no-scrollbar pr-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    {tabs[activeTab].content}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-white/40 flex justify-between items-center text-[10px] font-black text-pink-300 uppercase tracking-widest bg-white/20 backdrop-blur-sm -mx-4 px-4 sticky bottom-0">
                <span className="flex items-center gap-1"><Heart size={10} fill="currentColor" /> Shraddha's Day</span>
                <span>Vol. 2026 • Page {activeTab + 1}/6</span>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;900&family=Playfair+Display:ital,wght@0,900;1,900&display=swap');
        
        body {
          font-family: 'Outfit', sans-serif;
          background-color: #fffafa;
          background-image: 
            radial-gradient(at 0% 0%, hsla(330,100%,98%,1) 0, transparent 50%), 
            radial-gradient(at 50% 0%, hsla(0,100%,98%,1) 0, transparent 50%), 
            radial-gradient(at 100% 0%, hsla(330,100%,98%,1) 0, transparent 50%),
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l-5 15-15 5 15 5 5 15 5-15 15-5-15-5z' fill='%23ff69b4' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        input[type='range']::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          background: #ec4899;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
}
