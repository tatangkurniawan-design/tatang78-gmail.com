import React, { useState, useEffect, useRef } from 'react';
import { 
  Sun, 
  HelpCircle, 
  Compass, 
  BookOpen, 
  MessageSquare, 
  Trophy, 
  Play, 
  Pause, 
  Info, 
  CheckCircle, 
  XCircle, 
  Map, 
  Rocket, 
  Orbit, 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  Moon,
  RefreshCw,
  Send,
  HelpCircle as HelpIcon,
  Award
} from 'lucide-react';
import { SOLAR_SYSTEM_DATA, OTHER_CELESTIAL_BODIES, GENERAL_THEORY_SECTIONS, QUIZ_QUESTIONS } from './data';
import { PlanetData, Question, ChatMessage } from './types';

function getQuizGradeMessage(score: number, total: number) {
  const percentage = (score / total) * 100;
  if (percentage === 100) {
    return {
      title: "Sempurna! Kosmonot Ulung 🌟",
      desc: "Luar biasa! Kamu berhasil menjawab seluruh pertanyaan dengan sangat tepat tanpa ada kesalahan sama sekali. Kamu adalah ahli astronomi masa depan!",
      color: "text-emerald-400"
    };
  } else if (percentage >= 80) {
    return {
      title: "Hebat! Taruna Astronomi Mandiri 🧑‍🚀",
      desc: "Keren sekali! Pemahamanmu mengenai materi tata surya kelas VII sangat matang. Terus pertahankan rasa ingin tahumu tentang alam semesta!",
      color: "text-indigo-400"
    };
  } else if (percentage >= 60) {
    return {
      title: "Cukup Baik! Penjelajah Muda 🛰️",
      desc: "Kerja bagus! Kamu sudah memahami konsep-konsep dasar dengan baik. Yuk baca ulasan jawaban di bawah ini untuk belajar lebih dalam lagi.",
      color: "text-yellow-400"
    };
  } else {
    return {
      title: "Tetap Semangat! Kadet Pengamat Langit 🌌",
      desc: "Jangan patah semangat! Tata surya kita memang sangat luas dan penuh dengan detail menarik. Coba ulangi kuis setelah membaca kembali Lembar Teori atau bertanya ke Asisten AI kita ya!",
      color: "text-rose-400"
    };
  }
}

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'teori' | 'visualisasi' | 'kuis' | 'asisten'>('teori');
  
  // Visualizer Selected Planet & Rotation state
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData>(SOLAR_SYSTEM_DATA[3]); // Default Bumi
  const [rotationSpeed, setRotationSpeed] = useState<number>(1);
  const [isRotating, setIsRotating] = useState<boolean>(true);

  // Quiz State
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<{questionId: number; answer: string; isCorrect: boolean}[]>([]);
  const [showQuizReview, setShowQuizReview] = useState<boolean>(false);

  // Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Halo! Saya Asisten Astronomi Pintar-mu. 🌌 Saya siap membantumu mempelajari semua tentang planet, bintang, gravitasi, dan misteri tata surya kita! Coba tanyakan sesuatu pada saya, atau klik salah satu topik bantuan di bawah.',
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Canvas Refs & Variables for 3D sphere simulation
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const rotationOffsetRef = useRef<number>(0);

  // Scroll to bottom of chat whenever messages or loading state changes
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatLoading]);

  // Canvas 3D rendering engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const radius = Math.min(width, height) / 3.4;
    const centerX = width / 2;
    const centerY = height / 2;

    const draw = () => {
      // Clear with radial cosmic gradient
      ctx.clearRect(0, 0, width, height);

      // Space background inside canvas bounding
      const bgGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, width / 2);
      bgGrad.addColorStop(0, '#0a0d22');
      bgGrad.addColorStop(1, '#030510');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);
      
      // Draw static space dust stars
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      for (let i = 0; i < 35; i++) {
        const x = (Math.sin(i * 142) * 0.5 + 0.5) * width;
        const y = (Math.cos(i * 328) * 0.5 + 0.5) * height;
        const starRadius = (Math.sin(i * 5) * 0.5 + 0.5) * 1.2 + 0.5;
        ctx.beginPath();
        ctx.arc(x, y, starRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Atmospheric outer aura glow
      const outerGlow = ctx.createRadialGradient(centerX, centerY, radius * 0.9, centerX, centerY, radius * 1.4);
      outerGlow.addColorStop(0, selectedPlanet.atmosphereColor || 'rgba(255, 255, 255, 0.1)');
      outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Update rotation offsets
      if (isRotating) {
        rotationOffsetRef.current += 0.015 * rotationSpeed;
      }
      const angleOffset = rotationOffsetRef.current;

      // Render satellite orbits situated behind the planet sphere
      if (selectedPlanet.satellitesCount > 0) {
        selectedPlanet.satellites.slice(0, 3).forEach((satName, idx) => {
          const orbitRX = radius * 1.55 + idx * 24;
          const orbitRY = radius * 0.35 + idx * 6;
          const orbitAngle = Math.PI / 15; // incline for perspective
          
          const speed = (0.012 / (idx + 1)) * rotationSpeed;
          const angle = angleOffset * (idx % 2 === 0 ? 1 : -1) * speed * 3.5 + (idx * Math.PI / 1.5);
          
          const rawX = Math.cos(angle) * orbitRX;
          const rawY = Math.sin(angle) * orbitRY;

          // Rotate coordinate system by orbitAngle for the inclined ellipse path
          const satX = centerX + (rawX * Math.cos(orbitAngle) - rawY * Math.sin(orbitAngle));
          const satY = centerY + (rawX * Math.sin(orbitAngle) + rawY * Math.cos(orbitAngle));

          // Draw the orbit path behind
          if (Math.sin(angle) < 0) {
            ctx.beginPath();
            ctx.ellipse(centerX, centerY, orbitRX, orbitRY, orbitAngle, Math.PI, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Draw moon bullet dot
            ctx.beginPath();
            ctx.arc(satX, satY, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = '#cbd5e1';
            ctx.fill();
          }
        });
      }

      // Planet sphere masking & texture rendering
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.clip();

      // Draw primary base surface color
      ctx.fillStyle = selectedPlanet.color;
      ctx.fillRect(centerX - radius - 5, centerY - radius - 5, radius * 2 + 10, radius * 2 + 10);

      // Render custom surface patterns depending on planetary design type
      if (selectedPlanet.surfaceTexture === 'sun') {
        // Solar storm flares
        ctx.fillStyle = selectedPlanet.accentColor;
        for (let i = 0; i < 6; i++) {
          const shift = (angleOffset * 45 + i * 55) % (radius * 4);
          ctx.beginPath();
          ctx.arc(centerX - radius * 1.8 + shift, centerY + Math.sin(i * 1.8 + angleOffset) * 25, radius * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (selectedPlanet.surfaceTexture === 'stripes') {
        const hAccent = selectedPlanet.accentColor;
        const stripeHeights = [0.18, 0.22, 0.12, 0.28, 0.2];
        let runningY = centerY - radius;
        
        stripeHeights.forEach((frac, idx) => {
          const chunkH = frac * radius * 2;
          if (idx % 2 === 1) {
            ctx.fillStyle = hAccent;
            ctx.fillRect(centerX - radius, runningY, radius * 2, chunkH);
            
            // Draw Giant Spot for Jupiter
            if (selectedPlanet.id === 'jupiter' && idx === 3) {
              const spotAngle = angleOffset * 0.4;
              const spotX = centerX + Math.cos(spotAngle) * (radius * 0.7);
              if (Math.sin(spotAngle) > -0.2) { // on face
                ctx.beginPath();
                ctx.ellipse(spotX, runningY + chunkH/2, 14, 8, 0, 0, Math.PI * 2);
                ctx.fillStyle = '#ab3216';
                ctx.fill();
              }
            }
          } else {
            ctx.fillStyle = selectedPlanet.color;
            ctx.fillRect(centerX - radius, runningY, radius * 2, chunkH);
          }
          runningY += chunkH;
        });
      } else if (selectedPlanet.surfaceTexture === 'crater') {
        ctx.fillStyle = selectedPlanet.accentColor;
        for (let i = 0; i < 9; i++) {
          const xOffset = Math.sin(i * 3.7 + angleOffset * 0.25) * radius * 1.4;
          const craterX = centerX + xOffset;
          const craterY = centerY + Math.cos(i * 2.1) * radius * 0.65;
          const crRad = (i % 3 === 0) ? 8 : 4.5;
          
          if (Math.abs(xOffset) < radius * 0.95) {
            ctx.beginPath();
            ctx.arc(craterX, craterY, crRad, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(craterX - 0.7, craterY - 0.7, crRad * 0.8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
            ctx.fill();
          }
        }
      } else {
        // Multi-layered clouds and geographic look for Earth/Venus/Uranus/Neptune
        ctx.fillStyle = selectedPlanet.accentColor;
        for (let i = 0; i < 5; i++) {
          const shiftX = centerX - radius * 1.5 + ((angleOffset * 18 + i * 65) % (radius * 3));
          const shiftY = centerY - radius * 0.45 + Math.sin(i * 1.6 + angleOffset * 0.4) * 28;
          ctx.beginPath();
          ctx.ellipse(shiftX, shiftY, 32 + (i * 8), 10 + (i * 3), Math.PI/10, 0, Math.PI * 2);
          ctx.fill();
        }

        // Custom features for Earth specifically
        if (selectedPlanet.id === 'earth') {
          // Dynamic land masses
          ctx.fillStyle = '#22c55e'; // Green continent look
          for (let i = 0; i < 4; i++) {
            const cX = centerX + Math.cos(angleOffset * 0.35 + i * 1.8) * radius * 1.15;
            const cY = centerY + Math.sin(i * 1.2) * radius * 0.45;
            if (Math.abs(cX - centerX) < radius * 0.9) {
              ctx.beginPath();
              ctx.arc(cX, cY, 18 + i * 7, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          // Fluffy white clouds
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          for (let i = 0; i < 3; i++) {
            const clX = centerX + Math.cos(angleOffset * 0.6 + i * 2.5) * radius * 1.1;
            const clY = centerY - radius * 0.2 + i * 18;
            if (Math.abs(clX - centerX) < radius * 0.95) {
              ctx.beginPath();
              ctx.ellipse(clX, clY, 26, 7, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.restore(); // Exit clipped context

      // Volume Sphere Shadows (Light source located top-left-front)
      const volumetricShadow = ctx.createRadialGradient(
        centerX - radius * 0.4, centerY - radius * 0.4, radius * 0.25,
        centerX, centerY, radius
      );
      volumetricShadow.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
      volumetricShadow.addColorStop(0.4, 'rgba(0,0,0,0.1)');
      volumetricShadow.addColorStop(0.85, 'rgba(0, 0, 0, 0.82)');
      volumetricShadow.addColorStop(1, 'rgba(0, 0, 0, 0.97)');
      ctx.fillStyle = volumetricShadow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius + 1, 0, Math.PI * 2);
      ctx.fill();

      // Outer atmosphere halo ring stroke
      ctx.strokeStyle = selectedPlanet.atmosphereColor || 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius - 1.5, 0, Math.PI * 2);
      ctx.stroke();

      // Drawing Saturn's majestic rings
      if (selectedPlanet.hasRings) {
        // Draw the incline ellipse representation of Saturn ring system
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius * 1.95, radius * 0.38, -Math.PI / 11, 0, Math.PI * 2);
        ctx.strokeStyle = selectedPlanet.ringColor || 'rgba(194, 150, 91, 0.5)';
        ctx.lineWidth = 15;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius * 1.7, radius * 0.34, -Math.PI / 11, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)'; // Cassini Division gap spacer
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius * 1.55, radius * 0.3, -Math.PI / 11, 0, Math.PI * 2);
        ctx.strokeStyle = selectedPlanet.ringColor || 'rgba(194, 150, 91, 0.25)';
        ctx.lineWidth = 5;
        ctx.stroke();

        // 3D Mask layer redraw for the front-facing top hemisphere of the planet body
        ctx.save();
        ctx.beginPath();
        // Slice top hemisphere to mask standard ring rendering
        ctx.arc(centerX, centerY, radius, -Math.PI * 0.92 - Math.PI / 11, 0.08 - Math.PI / 11);
        ctx.clip();
        
        ctx.fillStyle = selectedPlanet.color;
        ctx.fillRect(centerX - radius - 2, centerY - radius - 2, radius * 2 + 4, radius * 2 + 4);

        const hAccent = selectedPlanet.accentColor;
        const stripeHeights = [0.18, 0.22, 0.12, 0.28, 0.2];
        let runningY = centerY - radius;
        stripeHeights.forEach((frac, idx) => {
          const chunkH = frac * radius * 2;
          if (idx % 2 === 1) {
            ctx.fillStyle = hAccent;
            ctx.fillRect(centerX - radius, runningY, radius * 2, chunkH);
          } else {
            ctx.fillStyle = selectedPlanet.color;
            ctx.fillRect(centerX - radius, runningY, radius * 2, chunkH);
          }
          runningY += chunkH;
        });

        // Volume shading overlay for redrawn hemisphere mask
        ctx.fillStyle = volumetricShadow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Render satellite orbits situated physically in front of planet body
      if (selectedPlanet.satellitesCount > 0) {
        selectedPlanet.satellites.slice(0, 3).forEach((satName, idx) => {
          const orbitRX = radius * 1.55 + idx * 24;
          const orbitRY = radius * 0.35 + idx * 6;
          const orbitAngle = Math.PI / 15;
          
          const speed = (0.012 / (idx + 1)) * rotationSpeed;
          const angle = angleOffset * (idx % 2 === 0 ? 1 : -1) * speed * 3.5 + (idx * Math.PI / 1.5);
          
          const rawX = Math.cos(angle) * orbitRX;
          const rawY = Math.sin(angle) * orbitRY;

          const satX = centerX + (rawX * Math.cos(orbitAngle) - rawY * Math.sin(orbitAngle));
          const satY = centerY + (rawX * Math.sin(orbitAngle) + rawY * Math.cos(orbitAngle));

          // Draw front path portion
          if (Math.sin(angle) >= 0) {
            ctx.beginPath();
            ctx.ellipse(centerX, centerY, orbitRX, orbitRY, orbitAngle, 0, Math.PI);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Draw moon bullet
            ctx.beginPath();
            ctx.arc(satX, satY, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#f8fafc';
            ctx.fill();
            
            // Draw text tag
            ctx.font = '9px system-ui, sans-serif';
            ctx.fillStyle = '#94a3b8';
            ctx.fillText(satName.split(' ')[0], satX + 6, satY + 3);
          }
        });
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [selectedPlanet, rotationSpeed, isRotating]);

  // Handle planet selection changes
  const handlePlanetSelect = (planet: PlanetData) => {
    setSelectedPlanet(planet);
  };

  // Preset quick message trigger in AI Chat help desk
  const handlePresetMessageClick = (prefix: string) => {
    const text = prefix + selectedPlanet.name;
    handleChatSend(text);
  };

  // Main Chat query logic
  const handleChatSend = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMsg]);
    if (!customText) {
      setChatInput('');
    }
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatMessages.slice(-8)
        }),
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: data.text || 'Gagal memproses pesan.',
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'assistant',
          text: 'Waduh! Pemancar sinyal satelit asisten terputus badai surya kosmik! ⚠️ Sinyal asisten gagal diteruskan. Silakan cek ulang konfigurasi API key-mu atau kirim kembali pertanyaan singkat yang sama.',
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Submit Active QA input answers
  const handleQuizSubmit = () => {
    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    let isCorrect = false;

    if (question.type === 'multiple_choice') {
      isCorrect = selectedAnswer === question.correctAnswer;
    } else if (question.type === 'true_false') {
      isCorrect = selectedAnswer.toLowerCase() === question.correctAnswer.toLowerCase();
    } else if (question.type === 'fill_gap') {
      const parsedUser = selectedAnswer.trim().toLowerCase();
      const parsedAns = question.correctAnswer.trim().toLowerCase();
      isCorrect = parsedUser.includes(parsedAns) || parsedAns.includes(parsedUser);
    }

    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }

    setUserAnswers(prev => [...prev, {
      questionId: question.id,
      answer: selectedAnswer,
      isCorrect: isCorrect
    }]);

    setIsSubmitted(true);
  };

  const handleNextQuizQuestion = () => {
    const nextIdx = currentQuestionIndex + 1;
    if (nextIdx < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIndex(nextIdx);
      setSelectedAnswer('');
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setIsSubmitted(false);
    setQuizScore(0);
    setQuizFinished(false);
    setUserAnswers([]);
    setQuizStarted(true);
    setShowQuizReview(false);
  };

  // Calculate dynamic quiz status levels
  const gradeSummary = getQuizGradeMessage(quizScore, QUIZ_QUESTIONS.length);

  return (
    <div className="min-h-screen bg-[#040612] text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Header Panel navbar */}
      <header className="border-b border-indigo-950/70 bg-[#090c22]/90 backdrop-blur-md sticky top-0 z-40 px-4 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* logo profile brand */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg ring-1 ring-white/15">
              <Sun className="h-6 w-6 text-yellow-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-900/60">
                  SMP Kelas VII
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
              </div>
              <h1 className="text-md sm:text-lg font-extrabold bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                Tata Surya Interaktif
              </h1>
            </div>
          </div>

          {/* Tab Selection Row */}
          <nav className="flex items-center gap-1.5 bg-[#0b0e25] p-1 rounded-xl border border-indigo-950/90 overflow-x-auto w-full sm:w-auto">
            <button 
              id="tab-btn-teori"
              onClick={() => setActiveTab('teori')}
              className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap transition-all ${activeTab === 'teori' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-[#121633]'}`}
            >
              <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
              <span>Modul Teori</span>
            </button>
            <button 
              id="tab-btn-visualisasi"
              onClick={() => setActiveTab('visualisasi')}
              className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap transition-all ${activeTab === 'visualisasi' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-[#121633]'}`}
            >
              <Orbit className="h-3.5 w-3.5 text-indigo-400 animate-spin-slow" />
              <span>Planet 3D</span>
            </button>
            <button 
              id="tab-btn-kuis"
              onClick={() => setActiveTab('kuis')}
              className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap transition-all ${activeTab === 'kuis' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-[#121633]'}`}
            >
              <Trophy className="h-3.5 w-3.5 text-indigo-400" />
              <span>Kuis Evaluasi</span>
            </button>
            <button 
              id="tab-btn-asisten"
              onClick={() => setActiveTab('asisten')}
              className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap transition-all ${activeTab === 'asisten' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-[#121633]'}`}
            >
              <MessageSquare className="h-3.5 w-3.5 text-indigo-400" />
              <span>Asisten AI</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container Core Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-start">
        
        {/* TAB 1: MODUL BELAJAR TEORI TATA SURYA */}
        {activeTab === 'teori' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn" id="theory-tab-view">
            
            {/* Left large explanation board */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Educational banner slide */}
              <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0b0e26] to-[#141944] border border-indigo-950/70 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-44 w-44 bg-indigo-500/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-8 -left-8 h-44 w-44 bg-purple-500/10 rounded-full blur-3xl"></div>
                
                <div className="flex items-center gap-2 text-xs font-bold text-yellow-400 uppercase tracking-wider mb-2.5">
                  <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                  <span>Kurikulum Merdeka Kelas 7 SMP</span>
                </div>
                
                <h2 className="text-xl md:text-2xl font-extrabold tracking-tight mb-3">
                  Sistem Tata Surya Kita 🪐
                </h2>
                <p className="text-slate-300 leading-relaxed text-xs md:text-sm max-w-3xl mb-5">
                  Tata surya adalah tatanan raksasa di ruang angkasa yang mengikat benda langit dengan pusat bintang yaitu Matahari. Yuk pelajari pembagian planet, orbit hukum Kepler, satelit alami, asteroid, komet, serta gerak rotasi revolusi di bawah ini.
                </p>

                {/* Sub features overview indicator card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1.5">
                  <div className="p-3 bg-[#060817] rounded-xl border border-indigo-900/40 flex items-start gap-2">
                    <span className="p-1 px-2.5 rounded bg-indigo-950 text-indigo-400 text-xs font-bold font-mono">A</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Planet Terestrial</h4>
                      <p className="text-[10px] text-slate-400">Padat berbatu: Merkurius dkk</p>
                    </div>
                  </div>
                  <div className="p-3 bg-[#060817] rounded-xl border border-indigo-900/40 flex items-start gap-2">
                    <span className="p-1 px-2.5 rounded bg-indigo-950 text-indigo-400 text-xs font-bold font-mono">B</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Planet Jovian</h4>
                      <p className="text-[10px] text-slate-400">Raksasa Gas & Es: Jupiter dkk</p>
                    </div>
                  </div>
                  <div className="p-3 bg-[#060817] rounded-xl border border-indigo-900/40 flex items-start gap-2">
                    <span className="p-1 px-2.5 rounded bg-indigo-950 text-indigo-400 text-xs font-bold font-mono">C</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Hukum Kepler</h4>
                      <p className="text-[10px] text-slate-400">Penentu lintasan planet elips</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Course Sections */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-indigo-400" />
                  <span>Materi Pembelajaran Utama</span>
                </h3>

                <div className="space-y-4">
                  {GENERAL_THEORY_SECTIONS.map((section, idx) => (
                    <div 
                      key={idx} 
                      className="p-5 rounded-xl bg-[#090c24] border border-indigo-950 hover:border-indigo-900/60 transition-colors"
                    >
                      <h4 className="text-sm md:text-md font-bold text-indigo-300 mb-2.5 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                        {section.title}
                      </h4>
                      <p className="text-xs md:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Small Body Types List (Komet, Asteroid, Meteor) */}
              <div className="p-5 rounded-xl bg-gradient-to-r from-[#0d0925] to-[#130d3a] border border-purple-950/40 space-y-4">
                <div className="flex items-center gap-2">
                  <Rocket className="h-4 w-4 text-purple-400" />
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Materi Benda Anggota Lain</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {OTHER_CELESTIAL_BODIES.map((body, i) => (
                    <div key={i} className="p-4 rounded-lg bg-[#070514] border border-purple-900/25 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wide mb-1.5">{body.name}</h4>
                        <p className="text-[11px] text-slate-300 leading-relaxed mb-3">{body.description}</p>
                      </div>
                      <div className="p-2 rounded bg-purple-950/30 border border-purple-900/30">
                        <p className="text-[10px] text-purple-300 italic">
                          <strong className="not-italic font-bold">Fakta:</strong> {body.fact}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Quick Nav Column */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Quick planet index map shortcuts */}
              <div className="p-4 rounded-xl bg-[#0a0d22] border border-indigo-950">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
                  <span>Jelajahi Planet</span>
                  <span className="text-[9px] px-1.5 py-0.5 bg-indigo-950 border border-indigo-900 rounded-md text-emerald-400">3D Ready</span>
                </h3>
                
                <div className="grid grid-cols-2 gap-2">
                  {SOLAR_SYSTEM_DATA.map((planet) => (
                    <button
                      key={planet.id}
                      onClick={() => {
                        setSelectedPlanet(planet);
                        setActiveTab('visualisasi');
                      }}
                      className="p-2.5 rounded-lg bg-[#060819] border border-indigo-950 hover:border-indigo-600 text-left flex items-center gap-2 group transition-all"
                    >
                      <span 
                        className="w-3 h-3 rounded-full inline-block shrink-0 ring-1 ring-white/10" 
                        style={{ backgroundColor: planet.color }}
                      ></span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-200 truncate group-hover:text-indigo-400">{planet.name}</p>
                        <p className="text-[9px] text-slate-500 truncate">{planet.type}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-indigo-950">
                  <button 
                    onClick={() => {
                      setSelectedPlanet(SOLAR_SYSTEM_DATA[3]); // Earth
                      setActiveTab('visualisasi');
                    }}
                    className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 group transition-all"
                  >
                    <span>Buka Simulator Planet 3D</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Kepler formulation lookup guide */}
              <div className="p-4 rounded-xl bg-[#0a0d22] border border-indigo-950 text-xs text-slate-300 space-y-3">
                <h4 className="font-bold text-slate-200 flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-indigo-400" />
                  <span>Panduan Hukum Kepler</span>
                </h4>
                <p className="text-slate-400 leading-normal text-[11px]">
                  Hukum Kepler (Johannes Kepler 1571-1630) menjelaskan tiga aturan pergerakan planet mengorbit matahari dengan sangat presisi.
                </p>
                <div className="space-y-2 pt-1">
                  <div className="p-2.5 bg-[#050714] rounded border border-indigo-950">
                    <p className="font-bold text-indigo-300">Hukum I Kepler</p>
                    <p className="text-[10px] text-slate-400 leading-normal">Lintasan planet berbentuk elips, matahari berada di salah satu titik apinya.</p>
                  </div>
                  <div className="p-2.5 bg-[#050714] rounded border border-indigo-950">
                    <p className="font-bold text-indigo-300">Hukum II Kepler</p>
                    <p className="text-[10px] text-slate-400 leading-normal">Luas daerah sapuan garis hubung matahari-planet bernilai sama dalam selang waktu yang sama.</p>
                  </div>
                  <div className="p-1.5 bg-indigo-950/40 rounded border border-indigo-900 text-center font-mono text-[10px] text-indigo-300">
                    T₁² / T₂² = r₁³ / r₂³
                  </div>
                </div>
              </div>

              {/* Prompt to Quiz Card widget */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950 to-purple-950 border border-indigo-700/30 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] [background-size:10px_10px] opacity-75"></div>
                <Trophy className="h-8 w-8 text-yellow-400 mx-auto mb-2 animate-bounce" />
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Siap Menguji Kemampuanmu?</h3>
                <p className="text-[11px] text-slate-400 max-w-[210px] mx-auto mt-1 mb-3">Ikuti kuis interkatif 10 pertanyaan lengkap dengan pemaparan alasan jawaban pembahasannya.</p>
                <button
                  onClick={() => {
                    setActiveTab('kuis');
                    handleResetQuiz();
                  }}
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-extrabold text-xs rounded-lg transition-transform hover:scale-105"
                >
                  Mulai Kuis Mandiri 🚀
                </button>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE 3D PLANET VISUALIZER & ORBIT SIMULATOR */}
        {activeTab === 'visualisasi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn" id="visualizer-tab-view">
            
            {/* Left Selection Column */}
            <div className="lg:col-span-3 space-y-4">
              <div className="p-4 rounded-xl bg-[#0a0d22] border border-indigo-950">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                  <span>Pilih Objek Angkasa</span>
                  <span className="text-[9px] px-1.5 py-0.5 bg-indigo-950 border border-indigo-900 rounded-md text-emerald-400 font-mono">Sphere</span>
                </h3>
                
                {/* Scrollable buttons container */}
                <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
                  {SOLAR_SYSTEM_DATA.map((planet) => {
                    const isSelected = selectedPlanet.id === planet.id;
                    return (
                      <button
                        key={planet.id}
                        id={`planet-selector-btn-${planet.id}`}
                        onClick={() => handlePlanetSelect(planet)}
                        className={`w-full p-2 rounded-lg border text-left flex items-center justify-between group transition-all ${isSelected ? 'bg-indigo-600/30 border-indigo-500 shadow-md shadow-indigo-600/10' : 'bg-transparent border-indigo-950/40 hover:bg-[#06081a] hover:border-indigo-900'}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span 
                            className="w-3 h-3 rounded-full inline-block shrink-0 ring-1 ring-white/10" 
                            style={{ backgroundColor: planet.color }}
                          ></span>
                          <div className="min-w-0">
                            <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                              {planet.name}
                            </h4>
                            <p className="text-[9px] text-emerald-400 font-semibold truncate font-mono">
                              {planet.distanceFromSun}
                            </p>
                          </div>
                        </div>

                        <ChevronRight className="h-3.5 w-3.5 text-slate-500 group-hover:translate-x-1 transition-all shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Study Tips alert card */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0c0c24] to-[#04040a] border border-indigo-950 text-xs space-y-2">
                <div className="flex items-center gap-1.5 text-yellow-400">
                  <Info className="h-4 w-4 shrink-0 text-yellow-400" />
                  <span className="font-bold">Tips Penjelajah</span>
                </div>
                <p className="text-slate-400 leading-normal text-[11px]">
                  Semakin jauh jarak planet ke matahari, semakin besar luas orbit revolusi yang ia tempuh, maka semakin lama pula tahunnya sejalan dengan **Hukum Kepler III (Harmonik)**.
                </p>
              </div>
            </div>

            {/* Central Planet Viewport canvas column */}
            <div className="lg:col-span-6 space-y-4">
              
              <div className="p-5 rounded-2xl bg-[#090b20] border border-indigo-950 flex flex-col items-center relative overflow-hidden shadow-2xl">
                
                {/* Visualizer header display overlay */}
                <div className="w-full flex justify-between items-center z-10 bg-[#050613]/90 backdrop-blur border border-indigo-950 p-3 px-4 rounded-xl mb-4">
                  <div>
                    <span className="text-[9px] uppercase font-extrabold tracking-wider text-emerald-400 inline-block mb-0.5 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-900">
                      Spesies: {selectedPlanet.type.toUpperCase().replace('_', ' ')}
                    </span>
                    <h2 className="text-md sm:text-lg font-extrabold text-white flex items-center gap-1.5">
                      {selectedPlanet.name} 
                      <span className="text-xs font-semibold text-slate-400 font-mono">({selectedPlanet.englishName})</span>
                    </h2>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-[9px] font-bold text-slate-400">JARAK ORBITAL</p>
                    <p className="text-xs font-mono font-bold text-indigo-300">{selectedPlanet.distanceFromSun}</p>
                  </div>
                </div>

                {/* Simulated 3D projection Canvas */}
                <div className="relative flex items-center justify-center p-3 rounded-2xl bg-[#03050b] border border-indigo-950 w-full max-w-[420px] aspect-square shadow-inner">
                  <canvas 
                    ref={canvasRef} 
                    width={400} 
                    height={400} 
                    className="w-full aspect-square rounded-xl hover:scale-[1.01] transition-transform"
                    style={{ maxHeight: '380px' }}
                  />
                  
                  <span className="absolute bottom-4 left-4 text-[8px] font-mono tracking-widest text-indigo-400/40">
                    RENDER PROPOSAL 3D PROJECTION
                  </span>
                </div>

                {/* Speed Controls Slider & Rotate Action */}
                <div className="w-full mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 z-10 bg-[#050613]/90 border border-indigo-950 p-3 rounded-xl">
                  
                  {/* Rotation Toggle */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsRotating(!isRotating)}
                      className={`p-2 rounded-lg border transition-all ${isRotating ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500' : 'bg-[#141731] text-slate-400 border-indigo-950 hover:bg-slate-800'}`}
                    >
                      {isRotating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 text-emerald-400" />}
                    </button>
                    
                    <span className="text-xs text-slate-300 font-medium">
                      {isRotating ? 'Rotasi Aktif' : 'Rotasi Berhenti'}
                    </span>
                  </div>

                  {/* Rotasi Slider Range */}
                  <div className="flex items-center gap-3 w-full sm:w-auto flex-1 max-w-[240px]">
                    <span className="text-[10px] font-mono text-slate-400">Kecepatan:</span>
                    <input 
                      type="range" 
                      min="0.2" 
                      max="3.5" 
                      step="0.1" 
                      value={rotationSpeed}
                      onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                      className="w-full h-1 bg-indigo-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <span className="text-xs font-mono font-bold text-indigo-400 w-8 text-right">
                      {rotationSpeed.toFixed(1)}x
                    </span>
                  </div>
                </div>

                {/* Secondary list of satellite chips */}
                {selectedPlanet.satellitesCount > 0 && (
                  <div className="w-full mt-3 bg-[#050613]/55 border border-indigo-950/60 p-3 rounded-xl text-xs space-y-1.5">
                    <span className="font-bold text-slate-300 flex items-center gap-1">
                      <Moon className="h-3.5 w-3.5 text-indigo-400" />
                      <span>Satelit Alami Dikenali ({selectedPlanet.satellitesCount}):</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPlanet.satellites.slice(0, 5).map((moons, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-0.5 rounded bg-slate-950 border border-indigo-950/80 text-slate-300 text-[10px] font-mono"
                        >
                          🌑 {moons}
                        </span>
                      ))}
                      {selectedPlanet.satellitesCount > 5 && (
                        <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[9px]">
                          +{selectedPlanet.satellitesCount - 5} lainnya
                        </span>
                      )}
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Right Specifications Column */}
            <div className="lg:col-span-3 space-y-4">
              
              <div className="p-4 rounded-xl bg-[#0a0d22] border border-indigo-950 space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-indigo-950 pb-2 flex items-center gap-2">
                  <Map className="h-4 w-4 text-indigo-400" />
                  <span>Katalog Fisis Planet</span>
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="p-2 rounded bg-[#060817] border border-indigo-950 flex justify-between">
                    <span className="text-slate-400 font-medium">Diameter</span>
                    <span className="font-bold font-mono text-slate-200">{selectedPlanet.diameter}</span>
                  </div>
                  
                  <div className="p-2 rounded bg-[#060817] border border-indigo-950 flex justify-between">
                    <span className="text-slate-400 font-medium">Periode Rotasi</span>
                    <span className="font-bold font-mono text-slate-200">{selectedPlanet.rotationPeriod}</span>
                  </div>

                  <div className="p-2 rounded bg-[#060817] border border-indigo-950 flex justify-between">
                    <span className="text-slate-400 font-medium">Periode Revolusi</span>
                    <span className="font-bold font-mono text-slate-200">{selectedPlanet.revolutionPeriod}</span>
                  </div>

                  <div className="p-2 rounded bg-[#060817] border border-indigo-950 flex justify-between">
                    <span className="text-slate-400 font-medium">Suhu</span>
                    <span className="font-bold font-mono text-amber-300 text-right">{selectedPlanet.temperature}</span>
                  </div>

                  <div className="p-2 rounded bg-[#060817] border border-indigo-950 flex justify-between">
                    <span className="text-slate-400 font-medium">Gaya Gravitasi</span>
                    <span className="font-bold font-mono text-indigo-300">{selectedPlanet.gravity}</span>
                  </div>
                </div>

                {/* geological explanation text description block */}
                <div className="pt-2">
                  <h4 className="text-[10px] uppercase font-extrabold tracking-widest text-[#42db81] mb-1">PROFIL BELAJAR:</h4>
                  <p className="text-[11px] text-slate-300 leading-normal bg-black/40 p-2.5 rounded-lg border border-indigo-950">
                    {selectedPlanet.description}
                  </p>
                </div>

                {/* Did You Know fact bubble */}
                <div className="pt-1.5">
                  <div className="p-3 bg-indigo-950/30 rounded-lg border border-indigo-900/60 relative overflow-hidden">
                    <span className="text-[10px] font-extrabold text-yellow-500 flex items-center gap-1 mb-1">
                      💡 Fakta Seru ({selectedPlanet.name}):
                    </span>
                    <p className="text-[11px] text-indigo-200 leading-relaxed italic">
                      "{selectedPlanet.funFact}"
                    </p>
                  </div>
                </div>

                {/* Redirect queries button to asisten */}
                <button
                  onClick={() => {
                    setActiveTab('asisten');
                    handlePresetMessageClick('Ceritakan lebih banyak fakta megenai planet ');
                  }}
                  className="w-full py-2 bg-indigo-950/80 hover:bg-indigo-900/60 text-indigo-300 rounded-lg text-xs font-bold border border-indigo-900 flex items-center justify-center gap-1"
                >
                  <MessageSquare className="h-3 w-3" />
                  <span>Tanyakan Asisten AI Tentang {selectedPlanet.name}</span>
                </button>

              </div>

            </div>
          </div>
        )}

        {/* TAB 3: QUIZ EVALUATION GAMEBOARD */}
        {activeTab === 'kuis' && (
          <div className="max-w-3xl mx-auto w-full animate-fadeIn" id="quiz-tab-view">
            
            {/* Intro Welcome Screen of Quiz */}
            {!quizStarted && !quizFinished && (
              <div className="p-6 md:p-10 rounded-2xl bg-gradient-to-br from-[#0c0e27] to-[#121535] border border-indigo-950 text-center space-y-6">
                
                {/* Rocket graphic animation */}
                <div className="relative w-16 h-16 bg-indigo-500/10 rounded-full mx-auto flex items-center justify-center border border-indigo-900">
                  <Rocket className="h-8 w-8 text-indigo-400 animate-bounce" />
                  <div className="absolute top-0 right-0 h-2.5 w-2.5 bg-yellow-400 rounded-full animate-ping"></div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold tracking-widest text-[#42db81] uppercase px-3 py-1 bg-emerald-950 rounded-full border border-emerald-900">
                    Evaluasi IPA Kelas 7
                  </span>
                  <h2 className="text-xl md:text-2xl font-extrabold text-white">
                    Uji Pengetahuan Tata Surya
                  </h2>
                  <p className="text-slate-300 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
                    Uji pemahamanmu dengan menjawab 10 pertanyaan berbasis kurikulum IPA kelas VII. Kuis ini mencakup karakteristik planet, gerak rotasi revolusi, komet asteroid, dan hukum astronomi dasar.
                  </p>
                </div>

                {/* Score badge highlight */}
                <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto text-left py-2">
                  <div className="p-3 bg-[#060819] rounded-xl border border-indigo-950">
                    <p className="text-[10px] text-slate-400">Total Pertanyaan</p>
                    <p className="text-lg font-bold font-mono text-slate-100">10 Soal</p>
                  </div>
                  <div className="p-3 bg-[#060819] rounded-xl border border-indigo-950">
                    <p className="text-[10px] text-slate-400">Metode Penilaian</p>
                    <p className="text-lg font-bold font-mono text-slate-100">Koreksi Langsung</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="start-quiz-btn"
                    onClick={() => {
                      setQuizStarted(true);
                      setQuizFinished(false);
                      setCurrentQuestionIndex(0);
                      setSelectedAnswer('');
                      setIsSubmitted(false);
                      setUserAnswers([]);
                      setQuizScore(0);
                    }}
                    className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold rounded-xl text-xs md:text-sm shadow-lg shadow-indigo-600/20 transition-all uppercase tracking-wider"
                  >
                    Mulai Kerjakan Sekarang 🚀
                  </button>
                </div>
              </div>
            )}

            {/* On-going QA Stage */}
            {quizStarted && !quizFinished && (
              <div className="p-5 md:p-7 rounded-2xl bg-[#090c22] border border-indigo-950 space-y-6">
                
                {/* Progress Indicators Header */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-semibold font-mono">
                      Pertanyaan {currentQuestionIndex + 1} dari {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="text-indigo-400 font-bold uppercase tracking-wider text-[10px] bg-indigo-950 px-2 py-0.5 rounded border border-indigo-900">
                      Tingkat: {QUIZ_QUESTIONS[currentQuestionIndex].difficulty.toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Visual tracker progress bar */}
                  <div className="w-full h-1.5 bg-indigo-950 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full transition-all"
                      style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Question body text */}
                <div className="p-4 bg-[#050716] rounded-xl border border-indigo-950">
                  <p className="text-sm md:text-base font-bold text-slate-100 leading-relaxed">
                    {QUIZ_QUESTIONS[currentQuestionIndex].questionText}
                  </p>
                </div>

                {/* Choices Inputs Container */}
                <div className="space-y-2.5">
                  
                  {/* MULTIPLE CHOICE TYPE */}
                  {QUIZ_QUESTIONS[currentQuestionIndex].type === 'multiple_choice' && QUIZ_QUESTIONS[currentQuestionIndex].options && (
                    <div className="grid grid-cols-1 gap-2">
                      {QUIZ_QUESTIONS[currentQuestionIndex].options.map((opt, idx) => {
                        const isChosen = selectedAnswer === idx.toString();
                        const isCorrectOpt = idx.toString() === QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer;
                        
                        let choiceStyle = "bg-[#06081a] border-indigo-950 text-slate-300 hover:bg-indigo-950/30";
                        if (!isSubmitted && isChosen) {
                          choiceStyle = "bg-indigo-600/20 border-indigo-500 text-white shadow-sm";
                        } else if (isSubmitted) {
                          if (isCorrectOpt) {
                            choiceStyle = "bg-emerald-950/50 border-emerald-500 text-emerald-300";
                          } else if (isChosen) {
                            choiceStyle = "bg-rose-950/50 border-rose-500 text-rose-300";
                          } else {
                            choiceStyle = "bg-[#06081a]/40 border-indigo-950/30 text-slate-500";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isSubmitted}
                            onClick={() => setSelectedAnswer(idx.toString())}
                            className={`w-full p-3.5 rounded-xl border text-left text-xs md:text-sm font-medium transition-all flex items-center justify-between ${choiceStyle}`}
                          >
                            <span className="flex items-center gap-3">
                              <span className="h-5 w-5 rounded-md bg-[#090b20] border border-indigo-900/40 flex items-center justify-center text-[10px] font-bold font-mono">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              {opt}
                            </span>
                            
                            {/* Visual state icons when submitted */}
                            {isSubmitted && isCorrectOpt && <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />}
                            {isSubmitted && isChosen && !isCorrectOpt && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* TRUE OR FALSE TYPE */}
                  {QUIZ_QUESTIONS[currentQuestionIndex].type === 'true_false' && (
                    <div className="grid grid-cols-2 gap-3">
                      {['Benar', 'Salah'].map((optionText) => {
                        const isChosen = selectedAnswer.toLowerCase() === optionText.toLowerCase();
                        const isCorrectOpt = optionText.toLowerCase() === QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer.toLowerCase();

                        let optCardStyle = "bg-[#06081a] border-indigo-950 hover:bg-indigo-950/20";
                        if (!isSubmitted && isChosen) {
                          optCardStyle = "bg-indigo-600/30 border-indigo-500 text-white";
                        } else if (isSubmitted) {
                          if (isCorrectOpt) {
                            optCardStyle = "bg-emerald-950/40 border-emerald-500 text-emerald-300";
                          } else if (isChosen) {
                            optCardStyle = "bg-rose-950/40 border-rose-500 text-rose-300";
                          } else {
                            optCardStyle = "bg-transparent border-indigo-950/30 text-slate-500";
                          }
                        }

                        return (
                          <button
                            key={optionText}
                            disabled={isSubmitted}
                            onClick={() => setSelectedAnswer(optionText)}
                            className={`p-4 rounded-xl border text-center font-bold text-xs md:text-sm transition-all ${optCardStyle}`}
                          >
                            <span>{optionText}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* FILL IN THE GAP TYPE */}
                  {QUIZ_QUESTIONS[currentQuestionIndex].type === 'fill_gap' && (
                    <div className="space-y-2">
                      <input 
                        type="text"
                        placeholder="Ketik jawabanmu di sini (contoh: meteor / bumi / komet)..."
                        value={selectedAnswer}
                        disabled={isSubmitted}
                        onChange={(e) => setSelectedAnswer(e.target.value)}
                        className="w-full p-3.5 bg-[#050716] border border-indigo-950 rounded-xl text-xs md:text-sm focus:outline-none focus:border-indigo-500 text-white placeholder-slate-500 font-medium"
                      />
                      
                      {isSubmitted && (
                        <div className="p-3.5 rounded-xl border bg-indigo-950/20 border-indigo-900 text-xs text-indigo-300 font-mono">
                          Kunci Jawaban Tepat: <strong className="text-emerald-400 capitalize">{QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer}</strong>
                        </div>
                      )}
                    </div>
                  )}

                </div>

                {/* Submitions Explanation feedback bubble block */}
                {isSubmitted && (
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-indigo-950 space-y-2 relative overflow-hidden animate-fadeIn">
                    <div className="flex items-center gap-2">
                      {userAnswers[currentQuestionIndex]?.isCorrect ? (
                        <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 uppercase bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
                          👍 JAWABAN BENAR!
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-rose-400 flex items-center gap-1 uppercase bg-rose-950 px-2 py-0.5 rounded border border-rose-900">
                          ❌ JAWABAN KURANG TEPAT
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-350 leading-relaxed">
                      <strong className="text-slate-200">Pembahasan:</strong> {QUIZ_QUESTIONS[currentQuestionIndex].explanation}
                    </p>
                  </div>
                )}

                {/* Action Buttons Panel */}
                <div className="flex justify-end pt-2">
                  {!isSubmitted ? (
                    <button
                      disabled={!selectedAnswer.trim()}
                      onClick={handleQuizSubmit}
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-950/60 disabled:text-slate-500 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      Kirim Jawaban Anda
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuizQuestion}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <span>
                        {currentQuestionIndex + 1 === QUIZ_QUESTIONS.length ? 'Lihat Hasil Akhir' : 'Lanjut Soal Berikutnya'}
                      </span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>

              </div>
            )}

            {/* Finished Result Screen */}
            {quizFinished && (
              <div className="space-y-6">
                
                {/* Primary Card summarizing grades */}
                <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0b0c23] to-[#141539] border border-indigo-950 relative overflow-hidden text-center space-y-4">
                  
                  {/* Decorative glowing sphere */}
                  <div className="absolute top-0 right-0 h-32 w-32 bg-yellow-500/10 rounded-full blur-2xl"></div>

                  <Award className="h-12 w-12 text-yellow-400 mx-auto animate-pulse" />
                  
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Hasil Evaluasi Belajar</p>
                    <h2 className={`text-xl md:text-2xl font-extrabold ${gradeSummary.color}`}>
                      {gradeSummary.title}
                    </h2>
                  </div>

                  <p className="text-slate-300 text-xs md:text-sm max-w-md mx-auto leading-normal">
                    {gradeSummary.desc}
                  </p>

                  {/* Circular visual score representation */}
                  <div className="p-4 bg-[#050616] rounded-xl border border-indigo-950 max-w-xs mx-auto flex items-center justify-around gap-2">
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-semibold">SKOR AKHIR</p>
                      <p className="text-2xl font-black font-mono text-indigo-400">{(quizScore / QUIZ_QUESTIONS.length) * 100}</p>
                    </div>
                    <div className="h-8 w-[1px] bg-indigo-950"></div>
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-semibold">BENAR / TOTAL</p>
                      <p className="text-lg font-bold font-mono text-slate-200">{quizScore} / {QUIZ_QUESTIONS.length}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleResetQuiz}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all"
                    >
                      Ulangi Kuis 🔄
                    </button>
                    
                    <button
                      onClick={() => setShowQuizReview(!showQuizReview)}
                      className="px-5 py-2.5 bg-[#141836] border border-indigo-950 hover:bg-indigo-950 text-slate-300 rounded-lg text-xs font-bold transition-all"
                    >
                      {showQuizReview ? 'Sembunyikan Review' : 'Review Lembar Pembahasan'}
                    </button>
                  </div>

                </div>

                {/* Show review options details list */}
                {showQuizReview && (
                  <div className="space-y-3.5 animate-fadeIn">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                      Ulasan Jawaban & Kunci Pembahasan
                    </h3>

                    {QUIZ_QUESTIONS.map((q, idx) => {
                      const userAns = userAnswers.find(ans => ans.questionId === q.id);
                      const isCorrect = userAns?.isCorrect;

                      return (
                        <div key={q.id} className="p-4 rounded-xl bg-[#090c22] border border-indigo-950 space-y-3">
                          <div className="flex justify-between items-start gap-4">
                            <h4 className="text-xs md:text-sm font-bold text-slate-200">
                              Soal {idx + 1}: {q.questionText}
                            </h4>
                            
                            {isCorrect ? (
                              <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900 uppercase">
                                Benar
                              </span>
                            ) : (
                              <span className="text-[9px] font-bold text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-900 uppercase">
                                Salah
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                            <div className="p-2 rounded bg-slate-950/40 text-slate-400">
                              <span>Jawabanmu: </span>
                              <strong className={`${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {q.type === 'multiple_choice' && q.options 
                                  ? q.options[parseInt(userAns?.answer || '')] || '-' 
                                  : userAns?.answer || '-'}
                              </strong>
                            </div>
                            <div className="p-2 rounded bg-slate-950/40 text-slate-400">
                              <span>Jawaban Benar: </span>
                              <strong className="text-emerald-400 font-bold capitalize">
                                {q.type === 'multiple_choice' && q.options 
                                  ? q.options[parseInt(q.correctAnswer)] 
                                  : q.correctAnswer}
                              </strong>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-300 leading-normal bg-black/20 p-2.5 rounded border border-indigo-950/50">
                            <strong>Pembahasan:</strong> {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            )}

          </div>
        )}

        {/* TAB 4: ASISTEN AI INTELLIGENT HELPER */}
        {activeTab === 'asisten' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn" id="asisten-tab-view">
            
            {/* Left Chat Window Panel */}
            <div className="lg:col-span-8 flex flex-col h-[520px] rounded-2xl bg-[#090c22] border border-indigo-950 overflow-hidden shadow-2xl">
              
              {/* Chat room header */}
              <div className="p-3 px-4 bg-[#0c0f2b] border-b border-indigo-950 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <span className="h-2.5 w-2.5 absolute bottom-0 right-0 rounded-full bg-emerald-500 border-2 border-[#090c22] animate-pulse"></span>
                    <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs ring-1 ring-white/10">
                      🚀
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-200">Asisten Astronomi Pintar</h3>
                    <p className="text-[10px] text-[#42db81] font-mono leading-none">Online - Didukung Gemini 3.5 Flash</p>
                  </div>
                </div>

                <button 
                  onClick={() => setChatMessages([
                    {
                      id: 'welcome',
                      sender: 'assistant',
                      text: 'Halo! Saya Asisten Astronomi Pintar-mu. 🌌 Saya siap membantumu mempelajari semua tentang planet, bintang, gravitasi, dan misteri tata surya kita! Coba tanyakan sesuatu pada saya, atau klik salah satu topik bantuan di bawah.',
                      timestamp: new Date()
                    }
                  ])}
                  className="p-1.5 rounded hover:bg-indigo-950 text-slate-400 hover:text-indigo-300 transition-colors"
                  title="Reset Percakapan"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Chat list viewport */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#050614]">
                {chatMessages.map((msg) => {
                  const isAssistant = msg.sender === 'assistant';
                  return (
                    <div 
                      key={msg.id}
                      className={`flex gap-2.5 ${isAssistant ? '' : 'flex-row-reverse'}`}
                    >
                      <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${isAssistant ? 'bg-indigo-950 text-indigo-400 border border-indigo-900' : 'bg-indigo-600 text-white'}`}>
                        {isAssistant ? '🪐' : '🧑‍🚀'}
                      </div>
                      
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[80%] space-y-1 ${isAssistant ? 'bg-[#0d102e] border border-indigo-950/70 text-slate-200' : 'bg-indigo-650/90 text-white shadow-md'}`}>
                        <p className="whitespace-pre-line font-normal">{msg.text}</p>
                        <p className="text-[8px] opacity-45 float-right font-mono select-none">
                          {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* Loading state indicator */}
                {isChatLoading && (
                  <div className="flex gap-2.5">
                    <div className="h-7 w-7 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-900 flex items-center justify-center font-bold text-xs">
                      🪐
                    </div>
                    <div className="p-3 bg-[#0d102e]/60 rounded-2xl text-xs max-w-[80%] flex items-center gap-2 text-slate-400">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      <span className="font-mono text-[10px]">Menyusun berkas transkrip radio satelit...</span>
                    </div>
                  </div>
                )}
                
                {/* Scroll Anchor */}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input panel */}
              <div className="p-3 bg-[#0c0f2b] border-t border-indigo-950">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleChatSend();
                  }}
                  className="flex gap-2"
                >
                  <input 
                    type="text"
                    placeholder="Tanyakan penemuan bintang, orbit hukum kepler, pasang surut air laut..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-1 p-2.5 rounded-lg bg-[#040510] border border-indigo-950 focus:outline-none focus:border-indigo-500 text-xs text-white placeholder-slate-500"
                  />
                  
                  <button
                    type="submit"
                    id="chat-send-btn"
                    disabled={!chatInput.trim() || isChatLoading}
                    className="px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-950 disabled:text-slate-500 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Kirim</span>
                    <Send className="h-3 w-3" />
                  </button>
                </form>
              </div>

            </div>

            {/* Right sidebar quick recommendation queries */}
            <div className="lg:col-span-4 space-y-4">
              
              <div className="p-4 rounded-xl bg-[#0a0d22] border border-indigo-950 space-y-3.5">
                <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <HelpIcon className="h-4 w-4 text-indigo-400" />
                  <span>Saran Bahan Diskusi SMP</span>
                </h4>
                
                <p className="text-[11px] text-slate-400 leading-normal">
                  Pilih chip di bawah ini untuk menanyakan materi Tata Surya Kurikulum Merdeka SMP Kelas VII langsung ke AI:
                </p>

                <div className="space-y-1.5">
                  {[
                    'Kenapa Pluto tidak dikelompokkan sebagai planet?',
                    'Jelaskan perbedaan planet dalam dan planet luar',
                    'Apa itu rotasi bumi dan apa dampak yang ditimbulkan?',
                    'Bagaimana bunyi hukum Kepler I, II, dan III?',
                    'Mengapa gravitasi matahari sangat menentukan tata surya?'
                  ].map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handlePresetMessageClick(sug)}
                      className="w-full p-2.5 rounded-lg bg-[#060817] hover:bg-[#121633] border border-indigo-950 hover:border-indigo-850 text-left text-[11px] text-slate-300 font-medium transition-all block truncate"
                      title={sug}
                    >
                      🌌 {sug}
                    </button>
                  ))}
                </div>
              </div>

              {/* System disclaimer summary card */}
              <div className="p-4 rounded-xl bg-[#090b20] border border-indigo-950 text-xs text-slate-400 leading-normal space-y-2">
                <p className="font-bold text-slate-300 flex items-center gap-1">
                  <Info className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Mengenai Asisten IPA kelas VII</span>
                </p>
                <p className="text-[11px]">
                  Asisten AI ini diajari secara khusus untuk berkomunikasi sesuai tingkat kognitif siswa SMP kelas 7 berumur ~12-14 tahun mendampingi belajar mandiri secara kreatif.
                </p>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Footer copyright */}
      <footer className="border-t border-indigo-950/40 bg-[#02040b] py-4 text-center text-[10px] text-slate-500">
        <p>© 2026 Media Pembelajaran Mandiri Interaktif Astronomi IPA SMP Kelas 7. Semua hak cipta dilindungi.</p>
        <p className="mt-1 font-mono text-slate-600">Terbuka untuk evaluasi belajar mandiri siswa sekolah menengah pertama.</p>
      </footer>

    </div>
  );
}
