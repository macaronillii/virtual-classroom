import React, { useState, useEffect, useRef } from 'react';
import { Video, VideoOff, Mic, MicOff, Monitor, Hand, Send, FileText, Pencil, Bell, Trophy, MessageCircle, Smile, Users, Palette, X, Check, Eye, LogOut, Sparkles, Zap, Star } from 'lucide-react';

const THEMES = {
  cosmic: {
    bg: 'bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950',
    card: 'bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-xl',
    text: 'text-white',
    border: 'border-purple-500/30',
    accent: 'bg-gradient-to-r from-purple-600 to-pink-600',
    hover: 'hover:bg-white/10',
    glow: 'shadow-lg shadow-purple-500/50'
  },
  cyber: {
    bg: 'bg-gradient-to-br from-slate-950 via-cyan-950 to-blue-950',
    card: 'bg-gradient-to-br from-cyan-900/30 to-blue-900/30 backdrop-blur-xl',
    text: 'text-cyan-50',
    border: 'border-cyan-500/30',
    accent: 'bg-gradient-to-r from-cyan-500 to-blue-500',
    hover: 'hover:bg-cyan-500/10',
    glow: 'shadow-lg shadow-cyan-500/50'
  },
  neon: {
    bg: 'bg-gradient-to-br from-gray-950 via-emerald-950 to-teal-950',
    card: 'bg-gradient-to-br from-emerald-900/30 to-teal-900/30 backdrop-blur-xl',
    text: 'text-emerald-50',
    border: 'border-emerald-500/30',
    accent: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    hover: 'hover:bg-emerald-500/10',
    glow: 'shadow-lg shadow-emerald-500/50'
  },
  aurora: {
    bg: 'bg-gradient-to-br from-violet-950 via-fuchsia-950 to-orange-950',
    card: 'bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30 backdrop-blur-xl',
    text: 'text-violet-50',
    border: 'border-violet-500/30',
    accent: 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-orange-500',
    hover: 'hover:bg-violet-500/10',
    glow: 'shadow-lg shadow-violet-500/50'
  }
};

export default function VirtualClassroom() {
  const [userRole, setUserRole] = useState('student');
  const [userName, setUserName] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [theme, setTheme] = useState('cosmic');
  const [activeTab, setActiveTab] = useState('video');
  
  const [videoOn, setVideoOn] = useState(true);
  const [audioOn, setAudioOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);
  
  const [participants, setParticipants] = useState([]);
  const [handRaised, setHandRaised] = useState(new Set());
  
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [pollResults, setPollResults] = useState({});
  
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState('#00ffff');
  const [drawings, setDrawings] = useState([]);
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState([
    { id: 1, title: '🚀 Welcome', content: 'Virtual Classroom 4.0' },
    { id: 2, title: '📚 Agenda', content: 'Interactive Learning Experience' },
    { id: 3, title: '💡 Q&A', content: 'Ask Anything!' }
  ]);
  
  const [notes, setNotes] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  
  const [whisperInput, setWhisperInput] = useState('');
  const [whisperMessages, setWhisperMessages] = useState([]);
  
  const [avatarPositions, setAvatarPositions] = useState({});
  
  const [sentiment, setSentiment] = useState(null);
  const [sentimentStats, setSentimentStats] = useState({ understand: 0, confused: 0, lost: 0 });

  const currentTheme = THEMES[theme];

  const handleJoin = () => {
    if (userName.trim()) {
      setIsJoined(true);
      const newParticipant = { id: Date.now(), name: userName, role: userRole };
      setParticipants(prev => [...prev, newParticipant]);
      setAttendance(prev => [...prev, { ...newParticipant, joinTime: new Date() }]);
      addNotification(`✨ ${userName} เข้าร่วมห้องเรียน`);
      
      setAvatarPositions(prev => ({
        ...prev,
        [newParticipant.id]: { x: Math.random() * 80 + 10, y: Math.random() * 70 + 15 }
      }));
    }
  };

  const handleLogout = () => {
    addNotification(`👋 ${userName} ออกจากห้องเรียน`);
    setIsJoined(false);
    setUserName('');
  };

  const addNotification = (message) => {
    const notif = { id: Date.now(), message, time: new Date() };
    setNotifications(prev => [notif, ...prev].slice(0, 5));
  };

  const toggleHandRaise = () => {
    const myId = participants.find(p => p.name === userName)?.id;
    if (myId) {
      setHandRaised(prev => {
        const newSet = new Set(prev);
        if (newSet.has(myId)) {
          newSet.delete(myId);
          addNotification(`${userName} ลดมือลง`);
        } else {
          newSet.add(myId);
          addNotification(`🎯 ${userName} ยกมือ!`);
          animateAvatar(myId);
        }
        return newSet;
      });
    }
  };

  const animateAvatar = (id) => {
    setAvatarPositions(prev => ({
      ...prev,
      [id]: { ...prev[id], bounce: true }
    }));
    setTimeout(() => {
      setAvatarPositions(prev => ({
        ...prev,
        [id]: { ...prev[id], bounce: false }
      }));
    }, 500);
  };

  const sendMessage = () => {
    if (chatInput.trim()) {
      const msg = { id: Date.now(), sender: userName, text: chatInput, time: new Date() };
      setMessages(prev => [...prev, msg]);
      setChatInput('');
    }
  };

  const sendWhisper = () => {
    if (whisperInput.trim()) {
      const whisper = { id: Date.now(), sender: userName, text: whisperInput, time: new Date(), private: true };
      setWhisperMessages(prev => [...prev, whisper]);
      setWhisperInput('');
      if (userRole === 'student') {
        addNotification('🤫 ส่งคำถามส่วนตัวถึงครูแล้ว');
      }
    }
  };

  const broadcastWhisper = (whisper) => {
    const msg = { ...whisper, private: false, broadcasted: true };
    setMessages(prev => [...prev, msg]);
    addNotification('📢 ครูแชร์คำตอบให้ทุกคนเห็น');
  };

  const startQuiz = () => {
    const quiz = {
      id: Date.now(),
      question: '🎯 ข้อใดถูกต้อง?',
      options: ['A. ตัวเลือก 1', 'B. ตัวเลือก 2', 'C. ตัวเลือก 3', 'D. ตัวเลือก 4'],
      correctAnswer: 1
    };
    setActiveQuiz(quiz);
    setQuizAnswers({});
    setPollResults({});
    addNotification('🎮 Quiz ใหม่เริ่มแล้ว!');
  };

  const submitQuizAnswer = (optionIndex) => {
    const myId = participants.find(p => p.name === userName)?.id;
    if (myId && activeQuiz) {
      setQuizAnswers(prev => ({ ...prev, [myId]: optionIndex }));
      setPollResults(prev => {
        const newResults = { ...prev };
        newResults[optionIndex] = (newResults[optionIndex] || 0) + 1;
        return newResults;
      });
      
      if (optionIndex === activeQuiz.correctAnswer) {
        setLeaderboard(prev => {
          const existing = prev.find(p => p.id === myId);
          if (existing) {
            return prev.map(p => p.id === myId ? { ...p, score: p.score + 10 } : p).sort((a, b) => b.score - a.score);
          } else {
            return [...prev, { id: myId, name: userName, score: 10 }].sort((a, b) => b.score - a.score);
          }
        });
        addNotification(`🎉 ${userName} ตอบถูก! +10 คะแนน`);
        animateAvatar(myId);
      }
    }
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    addNotification(`🎨 เปลี่ยนธีมเป็น ${newTheme}`);
  };

  const submitSentiment = (value) => {
    setSentiment(value);
    setSentimentStats(prev => ({
      ...prev,
      [value]: prev[value] + 1
    }));
  };

  const startDrawing = (e) => {
    if (!canvasRef.current) return;
    setIsDrawing(true);
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setDrawings(prev => [...prev, { x, y, color: drawColor, start: true }]);
  };

  const draw = (e) => {
    if (!isDrawing || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setDrawings(prev => [...prev, { x, y, color: drawColor }]);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    ctx.strokeStyle = drawColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.shadowBlur = 10;
    ctx.shadowColor = drawColor;
    
    drawings.forEach((point, i) => {
      if (point.start || i === 0) {
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
        ctx.strokeStyle = point.color;
        ctx.shadowColor = point.color;
        ctx.stroke();
      }
    });
  }, [drawings]);

  if (!isJoined) {
    return (
      <div className={`min-h-screen ${currentTheme.bg} ${currentTheme.text} flex items-center justify-center p-4 relative overflow-hidden`}>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-700"></div>
          <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse delay-1000"></div>
        </div>

        <div className={`${currentTheme.card} ${currentTheme.glow} rounded-3xl p-10 w-full max-w-md border ${currentTheme.border} relative z-10 animate-fade-in`}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 mb-4">
              <Sparkles className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Virtual Classroom
            </h1>
            <p className="text-gray-400">ห้องเรียนออนไลน์ยุคใหม่</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">ชื่อของคุณ</label>
              <input
                type="text"
                placeholder="กรอกชื่อ..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className={`w-full px-4 py-3 ${currentTheme.card} border ${currentTheme.border} rounded-xl ${currentTheme.text} focus:outline-none focus:ring-2 focus:ring-purple-500 transition`}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">บทบาท</label>
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
                className={`w-full px-4 py-3 ${currentTheme.card} border ${currentTheme.border} rounded-xl ${currentTheme.text} focus:outline-none focus:ring-2 focus:ring-purple-500 transition`}
              >
                <option value="student">👨‍🎓 นักเรียน</option>
                <option value="teacher">👨‍🏫 ครู</option>
              </select>
            </div>
            
            <button
              onClick={handleJoin}
              className={`w-full ${currentTheme.accent} ${currentTheme.glow} text-white py-4 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2`}
            >
              <Zap className="w-5 h-5" />
              เข้าร่วมห้องเรียน
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${currentTheme.bg} ${currentTheme.text} relative overflow-hidden`}>
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-700"></div>
      </div>

      {/* Header */}
      <div className={`${currentTheme.card} border-b ${currentTheme.border} backdrop-blur-xl sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${currentTheme.accent} ${currentTheme.glow} flex items-center justify-center`}>
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Virtual Classroom</h1>
                <p className="text-sm opacity-70">{userName} • {userRole === 'teacher' ? '👨‍🏫 ครู' : '👨‍🎓 นักเรียน'}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 opacity-70" />
              <select
                value={theme}
                onChange={(e) => changeTheme(e.target.value)}
                className={`px-4 py-2 ${currentTheme.card} border ${currentTheme.border} rounded-lg text-sm font-medium hover:bg-white/5 transition`}
              >
                <option value="cosmic">🌌 Cosmic</option>
                <option value="cyber">🤖 Cyber</option>
                <option value="neon">💚 Neon</option>
                <option value="aurora">🌈 Aurora</option>
              </select>
              
              <button
                onClick={handleLogout}
                className={`px-4 py-2 ${currentTheme.hover} border ${currentTheme.border} rounded-lg font-medium hover:border-red-500 hover:text-red-400 transition flex items-center gap-2`}
              >
                <LogOut className="w-4 h-4" />
                ออกจากระบบ
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Area */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-6 backdrop-blur-xl`}>
            <div className="aspect-video bg-gradient-to-br from-gray-950 to-gray-900 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden group">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
              
              {activeTab === 'video' && (
                <div className="relative z-10">
                  <div className="text-6xl mb-4">📹</div>
                  <div className="text-2xl font-bold">{screenShare ? '🖥️ Screen Share' : 'Video Stream'}</div>
                  <div className="text-sm text-gray-400 mt-2">Live Broadcasting</div>
                </div>
              )}
              
              {activeTab === 'slides' && (
                <div className="p-12 text-center relative z-10">
                  <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="text-2xl text-gray-300">{slides[currentSlide].content}</p>
                </div>
              )}
              
              {activeTab === 'whiteboard' && (
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={450}
                  className="w-full h-full cursor-crosshair relative z-10"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
              )}
              
              {activeTab === 'map' && (
                <div className="w-full h-full relative bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20">
                  <div className="absolute inset-0 p-8">
                    {Object.entries(avatarPositions).map(([id, pos]) => {
                      const participant = participants.find(p => p.id === parseInt(id));
                      return (
                        <div
                          key={id}
                          className={`absolute transition-all duration-500 ${pos.bounce ? 'animate-bounce' : ''}`}
                          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                        >
                          <div className={`w-16 h-16 rounded-2xl ${participant?.role === 'teacher' ? 'bg-gradient-to-br from-yellow-500 to-orange-500' : 'bg-gradient-to-br from-blue-500 to-purple-500'} flex items-center justify-center text-3xl border-4 border-white shadow-2xl transform hover:scale-110 transition`}>
                            {participant?.role === 'teacher' ? '👨‍🏫' : '👨‍🎓'}
                          </div>
                          <div className="text-xs text-center mt-2 font-bold px-2 py-1 bg-black/50 rounded-lg backdrop-blur">
                            {participant?.name}
                          </div>
                          {handRaised.has(parseInt(id)) && (
                            <div className="absolute -top-3 -right-3 text-3xl animate-bounce">✋</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Tab Controls */}
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
              {[
                { id: 'video', icon: Video, label: 'Video' },
                { id: 'slides', icon: FileText, label: 'Slides' },
                { id: 'whiteboard', icon: Pencil, label: 'Whiteboard' },
                { id: 'map', icon: Users, label: 'Classroom Map' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    activeTab === tab.id 
                      ? `${currentTheme.accent} ${currentTheme.glow} scale-105` 
                      : `${currentTheme.hover} border ${currentTheme.border}`
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Whiteboard Tools */}
            {activeTab === 'whiteboard' && (
              <div className="flex gap-3 items-center mb-6 p-4 bg-black/20 rounded-xl">
                <span className="text-sm font-medium">สี:</span>
                {['#00ffff', '#ff00ff', '#00ff00', '#ffff00', '#ff0066', '#ffffff'].map(color => (
                  <button
                    key={color}
                    onClick={() => setDrawColor(color)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-110 ${
                      drawColor === color ? 'border-white scale-110 shadow-lg' : 'border-gray-600'
                    }`}
                    style={{ backgroundColor: color, boxShadow: drawColor === color ? `0 0 20px ${color}` : 'none' }}
                  />
                ))}
                <button
                  onClick={() => setDrawings([])}
                  className={`px-4 py-2 ${currentTheme.hover} rounded-lg ml-auto border ${currentTheme.border} font-medium`}
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Slide Controls */}
            {activeTab === 'slides' && userRole === 'teacher' && (
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                  disabled={currentSlide === 0}
                  className={`px-6 py-3 ${currentTheme.accent} rounded-xl font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 transition`}
                >
                  ← Previous
                </button>
                <div className="px-6 py-3 bg-black/20 rounded-xl font-bold">
                  {currentSlide + 1} / {slides.length}
                </div>
                <button
                  onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                  disabled={currentSlide === slides.length - 1}
                  className={`px-6 py-3 ${currentTheme.accent} rounded-xl font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 transition`}
                >
                  Next →
                </button>
              </div>
            )}

            {/* Controls */}
            <div className="flex gap-3 justify-center flex-wrap mt-6">
              <button
                onClick={() => setVideoOn(!videoOn)}
                className={`p-4 rounded-xl ${videoOn ? currentTheme.accent : 'bg-red-600'} ${currentTheme.glow} hover:scale-110 active:scale-95 transition-all`}
              >
                {videoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
              </button>
              <button
                onClick={() => setAudioOn(!audioOn)}
                className={`p-4 rounded-xl ${audioOn ? currentTheme.accent : 'bg-red-600'} ${currentTheme.glow} hover:scale-110 active:scale-95 transition-all`}
              >
                {audioOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
              </button>
              {userRole === 'teacher' && (
                <button
                  onClick={() => setScreenShare(!screenShare)}
                  className={`p-4 rounded-xl ${screenShare ? 'bg-green-600' : currentTheme.accent} ${currentTheme.glow} hover:scale-110 active:scale-95 transition-all`}
                >
                  <Monitor className="w-6 h-6" />
                </button>
              )}
              <button
                onClick={toggleHandRaise}
                className={`p-4 rounded-xl ${handRaised.has(participants.find(p => p.name === userName)?.id) ? 'bg-yellow-600' : currentTheme.accent} ${currentTheme.glow} hover:scale-110 active:scale-95 transition-all`}
              >
                <Hand className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Quiz Section */}
          {activeQuiz && (
            <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-6 backdrop-blur-xl animate-fade-in`}>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400" />
                Live Quiz
              </h3>
              <p className="text-lg mb-6">{activeQuiz.question}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeQuiz.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => submitQuizAnswer(index)}
                    disabled={quizAnswers[participants.find(p => p.name === userName)?.id] !== undefined}
                    className={`p-4 rounded-xl border ${currentTheme.border} transition-all text-left font-medium ${
                      quizAnswers[participants.find(p => p.name === userName)?.id] === index 
                        ? `${currentTheme.accent} ${currentTheme.glow} scale-105` 
                        : `${currentTheme.hover}`
                    } disabled:opacity-70 hover:scale-105`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {userRole === 'teacher' && pollResults[index] && (
                        <span className="px-3 py-1 bg-black/30 rounded-lg text-sm">
                          {pollResults[index]} votes
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sentiment Poll */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-6 backdrop-blur-xl`}>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Smile className="w-6 h-6" />
              ความรู้สึกของคุณ (ไม่ระบุชื่อ)
            </h3>
            <div className="grid grid-cols-3 gap-3 mb-6">
              <button
                onClick={() => submitSentiment('understand')}
                className={`p-6 rounded-xl transition-all hover:scale-105 ${
                  sentiment === 'understand' 
                    ? 'bg-green-600 shadow-lg shadow-green-500/50 scale-105' 
                    : `${currentTheme.hover} border ${currentTheme.border}`
                }`}
              >
                <div className="text-4xl mb-2">😊</div>
                <div className="font-bold">เข้าใจ</div>
              </button>
              <button
                onClick={() => submitSentiment('confused')}
                className={`p-6 rounded-xl transition-all hover:scale-105 ${
                  sentiment === 'confused' 
                    ? 'bg-yellow-600 shadow-lg shadow-yellow-500/50 scale-105' 
                    : `${currentTheme.hover} border ${currentTheme.border}`
                }`}
              >
                <div className="text-4xl mb-2">🤔</div>
                <div className="font-bold">สับสน</div>
              </button>
              <button
                onClick={() => submitSentiment('lost')}
                className={`p-6 rounded-xl transition-all hover:scale-105 ${
                  sentiment === 'lost' 
                    ? 'bg-red-600 shadow-lg shadow-red-500/50 scale-105' 
                    : `${currentTheme.hover} border ${currentTheme.border}`
                }`}
              >
                <div className="text-4xl mb-2">😵</div>
                <div className="font-bold">ไม่เข้าใจ</div>
              </button>
            </div>
            {userRole === 'teacher' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-24 text-sm font-medium">😊 เข้าใจ</div>
                  <div className="flex-1 bg-gray-900 rounded-full h-8 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-green-600 to-emerald-500 h-8 rounded-full flex items-center justify-end px-3 transition-all duration-500"
                      style={{ width: `${participants.length > 0 ? (sentimentStats.understand / participants.length) * 100 : 0}%` }}
                    >
                      <span className="text-xs font-bold">{sentimentStats.understand}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 text-sm font-medium">🤔 สับสน</div>
                  <div className="flex-1 bg-gray-900 rounded-full h-8 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-yellow-600 to-orange-500 h-8 rounded-full flex items-center justify-end px-3 transition-all duration-500"
                      style={{ width: `${participants.length > 0 ? (sentimentStats.confused / participants.length) * 100 : 0}%` }}
                    >
                      <span className="text-xs font-bold">{sentimentStats.confused}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 text-sm font-medium">😵 ไม่เข้าใจ</div>
                  <div className="flex-1 bg-gray-900 rounded-full h-8 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-red-600 to-pink-500 h-8 rounded-full flex items-center justify-end px-3 transition-all duration-500"
                      style={{ width: `${participants.length > 0 ? (sentimentStats.lost / participants.length) * 100 : 0}%` }}
                    >
                      <span className="text-xs font-bold">{sentimentStats.lost}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-yellow-400" />
              <h3 className="font-bold text-lg">แจ้งเตือน</h3>
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="text-sm text-gray-500 text-center py-4">ไม่มีการแจ้งเตือน</div>
              ) : (
                notifications.map(notif => (
                  <div key={notif.id} className="text-sm p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur animate-fade-in">
                    {notif.message}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Participants */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-lg">ผู้เข้าร่วม</h3>
              <span className="ml-auto px-3 py-1 bg-blue-600 rounded-full text-xs font-bold">{participants.length}</span>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {participants.map(p => (
                <div key={p.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${p.role === 'teacher' ? 'bg-gradient-to-br from-yellow-500 to-orange-500' : 'bg-gradient-to-br from-blue-500 to-purple-500'}`}>
                    {p.role === 'teacher' ? '👨‍🏫' : '👨‍🎓'}
                  </div>
                  <span className="flex-1 font-medium">{p.name}</span>
                  {handRaised.has(p.id) && <span className="text-xl animate-bounce">✋</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          {leaderboard.length > 0 && (
            <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h3 className="font-bold text-lg">Leaderboard</h3>
              </div>
              <div className="space-y-2">
                {leaderboard.slice(0, 5).map((player, index) => (
                  <div key={player.id} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    index === 0 ? 'bg-yellow-600/20 border-yellow-500 shadow-lg shadow-yellow-500/30' :
                    index === 1 ? 'bg-gray-400/20 border-gray-400' :
                    index === 2 ? 'bg-orange-600/20 border-orange-500' :
                    'bg-white/5 border-white/10'
                  }`}>
                    <span className="text-2xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                    </span>
                    <span className="flex-1 font-medium">{player.name}</span>
                    <span className={`font-bold text-lg ${index === 0 ? 'text-yellow-400' : ''}`}>
                      {player.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chat */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-lg">แชท</h3>
            </div>
            <div className="space-y-2 mb-4 h-64 overflow-y-auto custom-scrollbar">
              {messages.length === 0 ? (
                <div className="text-sm text-gray-500 text-center py-8">ยังไม่มีข้อความ</div>
              ) : (
                messages.map(msg => (
                  <div key={msg.id} className={`p-3 rounded-xl animate-fade-in ${
                    msg.broadcasted ? 'bg-yellow-600/20 border border-yellow-500' : 'bg-white/5 border border-white/10'
                  }`}>
                    <div className="font-bold text-sm mb-1">{msg.sender}</div>
                    <div className="text-sm">{msg.text}</div>
                    {msg.broadcasted && (
                      <div className="text-xs text-yellow-400 mt-1 flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        Broadcasted by Teacher
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="พิมพ์ข้อความ..."
                className={`flex-1 px-4 py-3 ${currentTheme.card} border ${currentTheme.border} rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition`}
              />
              <button 
                onClick={sendMessage} 
                className={`${currentTheme.accent} px-4 py-3 rounded-xl hover:scale-110 active:scale-95 transition-all`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Whisper Mode */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-lg">คำถามส่วนตัว</h3>
            </div>
            {userRole === 'teacher' && whisperMessages.length > 0 ? (
              <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
                {whisperMessages.map(msg => (
                  <div key={msg.id} className="p-3 rounded-xl bg-purple-900/30 border border-purple-500 animate-fade-in">
                    <div className="font-bold text-sm mb-1 flex items-center gap-2">
                      <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs">
                        {msg.sender.charAt(0)}
                      </div>
                      {msg.sender}
                    </div>
                    <div className="text-sm mb-3">{msg.text}</div>
                    <button
                      onClick={() => broadcastWhisper(msg)}
                      className="text-xs bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-2 rounded-lg font-medium hover:scale-105 transition flex items-center gap-1"
                    >
                      <Zap className="w-3 h-3" />
                      แชร์คำตอบให้ทุกคนเห็น
                    </button>
                  </div>
                ))}
              </div>
            ) : userRole === 'student' ? (
              <div className="space-y-3">
                <textarea
                  value={whisperInput}
                  onChange={(e) => setWhisperInput(e.target.value)}
                  placeholder="ถามคำถามแบบส่วนตัวกับครู..."
                  className={`w-full h-24 px-4 py-3 ${currentTheme.card} border ${currentTheme.border} rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition`}
                />
                <button 
                  onClick={sendWhisper} 
                  className={`w-full ${currentTheme.accent} px-4 py-3 rounded-xl font-medium hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2`}
                >
                  <Eye className="w-4 h-4" />
                  ส่งแบบส่วนตัว
                </button>
              </div>
            ) : (
              <div className="text-sm text-gray-500 text-center py-4">ยังไม่มีคำถามส่วนตัว</div>
            )}
          </div>

          {/* Notes */}
          <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-green-400" />
              <h3 className="font-bold text-lg">บันทึก</h3>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="จดบันทึกของคุณที่นี่..."
              className={`w-full h-40 px-4 py-3 ${currentTheme.card} border ${currentTheme.border} rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-500 transition custom-scrollbar`}
            />
          </div>

          {/* Teacher Controls */}
          {userRole === 'teacher' && (
            <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                ควบคุมห้องเรียน
              </h3>
              <div className="space-y-3">
                <button 
                  onClick={startQuiz} 
                  className={`w-full ${currentTheme.accent} px-4 py-3 rounded-xl font-medium hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2`}
                >
                  <Star className="w-4 h-4" />
                  เริ่ม Quiz ใหม่
                </button>
                <button
                  onClick={() => addNotification('📢 ครูกำลังอธิบาย...')}
                  className={`w-full ${currentTheme.hover} border ${currentTheme.border} px-4 py-3 rounded-xl font-medium hover:scale-105 transition-all flex items-center justify-center gap-2`}
                >
                  <Bell className="w-4 h-4" />
                  ส่งประกาศ
                </button>
                <button
                  onClick={() => {
                    setHandRaised(new Set());
                    addNotification('✋ ลดมือทุกคนแล้ว');
                  }}
                  className={`w-full ${currentTheme.hover} border ${currentTheme.border} px-4 py-3 rounded-xl font-medium hover:scale-105 transition-all flex items-center justify-center gap-2`}
                >
                  <Hand className="w-4 h-4" />
                  ลดมือทั้งหมด
                </button>
              </div>
            </div>
          )}

          {/* Attendance */}
          {userRole === 'teacher' && (
            <div className={`${currentTheme.card} ${currentTheme.glow} rounded-2xl border ${currentTheme.border} p-5 backdrop-blur-xl`}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-green-400" />
                การเข้าเรียน
              </h3>
              <div className="text-sm space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-600/20 rounded-xl border border-green-500">
                  <span>เข้าร่วมทั้งหมด</span>
                  <span className="font-bold text-lg">{attendance.length} คน</span>
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto custom-scrollbar">
                  {attendance.slice(0, 5).map(a => (
                    <div key={a.id} className="text-xs p-2 bg-white/5 rounded-lg border border-white/10">
                      <span className="font-medium">{a.name}</span>
                      <span className="text-gray-400 ml-2">
                        {new Date(a.joinTime).toLocaleTimeString('th-TH')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}