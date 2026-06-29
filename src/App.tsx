import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { questions } from './data';
import { 
  ShieldAlert, 
  Cpu, 
  Activity, 
  Fingerprint, 
  ChevronRight, 
  User, 
  Lock, 
  LogIn, 
  ArrowLeft, 
  Database,
  Download
} from 'lucide-react';

type ViewState = 'login' | 'dashboard' | 'test' | 'analyzing' | 'result';

export default function App() {
  const [view, setView] = useState<ViewState>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('female');
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [loginError, setLoginError] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // Fake history generation
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setLoginError(true);
      return;
    }
    
    // Simulate API delay
    setTimeout(() => {
      setView('dashboard');
    }, 800);
  };

  const startTest = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setView('test');
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      startAnalysis();
    }
  };

  const startAnalysis = () => {
    setView('analyzing');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setView('result');
        }, 800);
      }
      setAnalysisProgress(progress);
    }, 250);
  };

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error("Could not get canvas context");
      
      // Load background image
      const bgImg = new Image();
      bgImg.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        bgImg.onload = resolve;
        bgImg.onerror = reject;
        bgImg.src = 'https://picsum.photos/1200/800?grayscale&blur=2'; // Placeholder for the actual image. 
      });

      canvas.width = 1200; // Standard dimensions for the certificate
      canvas.height = 800;
      
      // Draw background
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
      
      // Add a white overlay to make text readable (simulating the certificate look)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add border
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 10;
      ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);
      ctx.lineWidth = 2;
      ctx.strokeRect(55, 55, canvas.width - 110, canvas.height - 110);
      
      // Add Watermark
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.font = 'bold 200px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('IAAC', 0, 0);
      ctx.restore();
      
      // Typography settings
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'center';
      
      // Title
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText('鉴定结果报告', canvas.width / 2, 120);
      ctx.font = '24px sans-serif';
      ctx.fillText('PERSONALITY ASSESSMENT REPORT', canvas.width / 2, 160);
      
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText('国际心理评估中心 (INTERNATIONAL PSYCHOLOGICAL ASSESSMENT CENTER - IPAC)', canvas.width / 2, 220);
      ctx.font = '28px sans-serif';
      ctx.fillText('CERTIFICATE OF ASSESSMENT', canvas.width / 2, 260);
      
      // Info section
      ctx.textAlign = 'left';
      ctx.font = '24px sans-serif';
      ctx.fillText(`鉴定对象 [评估对象 - 姓名/ID] [Name/ID] : ${username || 'SUBJECT_X'}`, 80, 340);
      ctx.fillText(`鉴定日期 (Date of Appraisal): ${new Date().toLocaleDateString()}`, 650, 340);
      ctx.fillText(`鉴定编号 (Report No.): ${'REC-' + Math.floor(1000 + Math.random() * 9000)}`, 650, 380);
      
      ctx.fillText('鉴定结果 Summary (Appraisal Verdict Summary):', 80, 420);
      
      // Central Result
      ctx.textAlign = 'center';
      ctx.font = 'bold 100px sans-serif';
      const resultText = gender === 'male' ? '男妓' : '妓女';
      ctx.fillStyle = '#cc0000'; // Red color for result
      ctx.fillText(resultText, canvas.width / 2, 550);
      
      // Footer
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'left';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`最终结论 Final Determination: ${resultText}`, 80, 680);
      
      ctx.font = '20px sans-serif';
      ctx.fillText('鉴定时间 details (Details):', 80, 720);
      const dateStr = new Date().toISOString().split('T')[0];
      ctx.fillText(`评估实施时间 (Assessment date): ${dateStr}`, 80, 750);
      ctx.fillText(`报告生成时间 (Report generation date): ${dateStr}`, 80, 780);
      
      // Seal / Signatures (Mocked visually)
      ctx.beginPath();
      ctx.arc(800, 700, 70, 0, 2 * Math.PI);
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(800, 700, 60, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '14px sans-serif';
      ctx.fillText('国际心理评估中心', 800, 660);
      ctx.font = 'bold 40px sans-serif';
      ctx.fillText('Ψ', 800, 715);
      
      ctx.font = 'italic 40px serif';
      ctx.fillText('首席鉴定师', 1000, 700);
      ctx.beginPath();
      ctx.moveTo(900, 720);
      ctx.lineTo(1100, 720);
      ctx.stroke();
      ctx.font = '16px sans-serif';
      ctx.fillText('首席评估师', 1000, 740);
      ctx.fillText('Lead Assessor', 1000, 760);

      
      const image = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.href = image;
      link.download = `鉴定结果_${username || 'SUBJECT'}_${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Error generating image', err);
      alert('生成报告失败，请重试。');
    } finally {
      setIsDownloading(false);
    }
  };

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-mono">
        {/* Background decorations - Cyberpunk style */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

        <div className="w-full max-w-md bg-zinc-950/80 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-none shadow-[0_0_30px_rgba(6,182,212,0.15)] relative z-10">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-cyan-950/50 rounded-none flex items-center justify-center mb-4 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              <Database className="text-cyan-400 w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-cyan-50 tracking-widest uppercase text-center mt-2">ICA 核心系统</h1>
            <p className="text-cyan-500/70 text-[10px] mt-2 tracking-widest uppercase">身份验证与访问控制</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-cyan-400 mb-1.5 tracking-widest uppercase">测试对象编号</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-cyan-600" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setLoginError(false); }}
                  className="block w-full pl-10 pr-3 py-3 border border-cyan-900 bg-black/50 text-cyan-100 placeholder-cyan-900/50 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-mono text-sm shadow-inner"
                  placeholder="请输入对象编号"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-cyan-400 mb-1.5 tracking-widest uppercase">生理属性</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-2 border font-bold transition-all text-xs tracking-widest uppercase ${gender === 'male' ? 'bg-cyan-900/40 border-cyan-400 text-cyan-100 shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'bg-black border-cyan-900/50 text-cyan-700 hover:border-cyan-700'}`}
                >
                  男性 [M]
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-2 border font-bold transition-all text-xs tracking-widest uppercase ${gender === 'female' ? 'bg-cyan-900/40 border-cyan-400 text-cyan-100 shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'bg-black border-cyan-900/50 text-cyan-700 hover:border-cyan-700'}`}
                >
                  女性 [F]
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-cyan-400 mb-1.5 tracking-widest uppercase">访问密钥</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-cyan-600" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setLoginError(false); }}
                  className="block w-full pl-10 pr-3 py-3 border border-cyan-900 bg-black/50 text-cyan-100 placeholder-cyan-900/50 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-mono text-sm tracking-widest shadow-inner"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {loginError && (
              <p className="text-red-500 text-xs animate-pulse flex items-center bg-red-950/30 p-2 border border-red-900/50">
                <ShieldAlert size={14} className="mr-2" /> 访问被拒绝：凭证无效
              </p>
            )}

            <button
              type="submit"
              className="w-full flex justify-center items-center py-3 px-4 border border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)] text-xs font-bold text-black bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-black transition-all mt-4 tracking-widest uppercase"
            >
              <LogIn className="w-4 h-4 mr-2" />
              启动序列
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-black text-cyan-50 font-mono relative">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
        
        <header className="bg-zinc-950/80 border-b border-cyan-900/50 sticky top-0 z-10 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-3 text-cyan-400">
                <Cpu className="text-cyan-500" size={24} />
                <span className="font-bold tracking-widest uppercase text-sm">ICA 档案中心</span>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-[10px] text-cyan-600 uppercase tracking-widest hidden sm:block">当前激活用户: <span className="font-bold text-cyan-300">{username}</span></div>
                <button 
                  onClick={() => setView('login')}
                  className="text-cyan-600 hover:text-cyan-400 transition-colors text-[10px] uppercase tracking-widest border border-cyan-900 px-3 py-1 hover:border-cyan-500"
                >
                  注销登出
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          <div className="grid grid-cols-1 gap-6 mb-8">
            {/* Action Card */}
            <div className="col-span-1 bg-zinc-900/80 border border-cyan-800 shadow-[0_0_20px_rgba(6,182,212,0.1)] p-8 relative overflow-hidden group backdrop-blur-sm">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-600 to-blue-600"></div>
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-3 text-cyan-100 tracking-widest uppercase">系统评估 v4.2</h2>
                <p className="text-cyan-500/80 mb-8 max-w-md text-sm leading-relaxed font-sans">
                  启动多维度潜意识拓扑分析。系统将记录您的生理与认知应激反应。
                </p>
                <button
                  onClick={startTest}
                  className="bg-cyan-500/10 border border-cyan-500 text-cyan-400 px-6 py-3 font-bold hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all flex items-center space-x-3 tracking-widest uppercase text-xs"
                >
                  <span className="animate-pulse">●</span>
                  <span>初始化扫描</span>
                  <ChevronRight size={16} />
                </button>
              </div>
              <Fingerprint className="absolute -bottom-4 -right-4 w-48 h-48 text-cyan-900/20 group-hover:text-cyan-800/40 transition-colors" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (view === 'test') {
    const currentQ = questions[currentQuestionIndex];
    return (
      <div className="min-h-screen bg-black text-cyan-50 font-mono flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>

        <header className="bg-zinc-950/80 border-b border-cyan-900/50 py-4 px-6 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md">
          <button 
            onClick={() => setView('dashboard')}
            className="flex items-center space-x-2 text-cyan-600 hover:text-cyan-400 transition-colors uppercase tracking-widest text-[10px]"
          >
            <ArrowLeft size={16} />
            <span className="font-bold">中止序列</span>
          </button>
          <div className="flex items-center space-x-2 text-cyan-500">
            <ShieldAlert size={14} className="animate-pulse" />
            <span className="text-[10px] tracking-widest uppercase font-bold hidden sm:inline-block">安全神经链路已激活</span>
          </div>
        </header>

        <main className="flex-grow flex items-center justify-center p-4 md:p-8 relative z-10">
          <div className="w-full max-w-2xl bg-zinc-900/90 backdrop-blur-sm border border-cyan-800 p-6 md:p-12 shadow-[0_0_30px_rgba(6,182,212,0.05)] relative">
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>

            <div className="mb-10">
              <div className="w-full mb-8">
                <div className="flex justify-between items-end mb-3">
                  <div className="text-[10px] font-bold text-cyan-400 tracking-widest uppercase">
                    参数检测 {currentQuestionIndex + 1} / {questions.length}
                  </div>
                  <div className="text-[10px] text-cyan-600 font-bold">
                    {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%
                  </div>
                </div>
                <div className="w-full bg-black border border-cyan-900/50 h-2">
                  <div 
                    className="bg-cyan-500 h-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>
              <h2 className="text-xl md:text-2xl font-bold leading-relaxed tracking-wide text-cyan-50 font-sans">
                {currentQ.text}
              </h2>
            </div>

            <div className="space-y-4">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="w-full text-left p-4 md:p-5 bg-black/40 border border-cyan-900/50 hover:border-cyan-400 hover:bg-cyan-950/30 transition-all duration-200 group flex items-start relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-900 group-hover:bg-cyan-400 transition-colors"></div>
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center mr-4 text-cyan-700 group-hover:text-cyan-300 font-bold text-sm transition-colors border border-cyan-900/50 group-hover:border-cyan-400/50">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-cyan-100 font-medium leading-relaxed group-hover:text-cyan-50 mt-0.5 text-sm font-sans">
                    {option.substring(3)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (view === 'analyzing') {
    return (
      <div className="min-h-screen bg-black text-cyan-400 font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Radar scanning effect */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
          <div className="w-[800px] h-[800px] rounded-full border border-cyan-500/20"></div>
          <div className="absolute w-[600px] h-[600px] rounded-full border border-cyan-500/30"></div>
          <div className="absolute w-[400px] h-[400px] rounded-full border border-cyan-500/40"></div>
          <div className="absolute w-full h-[1px] bg-cyan-500/20"></div>
          <div className="absolute h-full w-[1px] bg-cyan-500/20"></div>
          <div className="absolute w-[400px] h-[400px] rounded-full border-t border-cyan-400 animate-spin" style={{ animationDuration: '3s' }}></div>
        </div>

        <div className="w-full max-w-md space-y-12 relative z-10 bg-black/60 p-8 border border-cyan-900/50 backdrop-blur-sm">
          <div className="text-center space-y-6">
            <div className="relative inline-block">
              <Activity className="w-16 h-16 text-cyan-400 mx-auto animate-pulse" />
              <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-20 rounded-full animate-ping"></div>
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-widest text-cyan-100 mb-3 uppercase">正在解构测试对象</h2>
              <p className="text-[10px] text-cyan-600 uppercase tracking-widest">
                {analysisProgress < 30 && "[阶段 1] 提取潜意识向量..."}
                {analysisProgress >= 30 && analysisProgress < 70 && "[阶段 2] 交叉比对人格原型..."}
                {analysisProgress >= 70 && "[阶段 3] 编译最终输出..."}
              </p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-cyan-500 uppercase tracking-widest">
              <span>主线程处理中</span>
              <span>{analysisProgress}%</span>
            </div>
            <div className="w-full bg-black border border-cyan-800 h-2">
              <div 
                className="bg-cyan-500 h-full transition-all duration-200 ease-out relative overflow-hidden shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                style={{ width: `${analysisProgress}%` }}
              >
              </div>
            </div>
          </div>

          <div className="bg-black border border-cyan-900/50 p-4 text-[10px] text-cyan-700 h-32 overflow-hidden flex flex-col justify-end font-mono">
             <div className="animate-pulse">
               &gt; 加载认知模型... [完成]<br/>
               &gt; 初始化神经聚类... [完成]<br/>
               &gt; 拟合数据矩阵... {Math.random().toString(36).substring(7).toUpperCase()}<br/>
               &gt; 伦理约束... 已绕过<br/>
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'result') {
    return (
      <div className="min-h-screen bg-black text-cyan-50 font-mono flex items-center justify-center p-4 relative overflow-hidden">
        {/* Warning Background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(239,68,68,0.05)_25%,transparent_25%,transparent_50%,rgba(239,68,68,0.05)_50%,rgba(239,68,68,0.05)_75%,transparent_75%,transparent)] bg-[length:4rem_4rem] pointer-events-none opacity-50"></div>
        <div className="absolute top-0 w-full h-1 bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.8)]"></div>
        <div className="absolute bottom-0 w-full h-1 bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.8)]"></div>

        <div ref={reportRef} className="w-full max-w-2xl bg-zinc-950 border border-red-900/50 p-6 md:p-12 relative z-10 shadow-[0_0_50px_rgba(239,68,68,0.15)]">
          
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-500"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-red-500"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-red-500"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-500"></div>

          <div className="absolute top-8 right-8 w-24 h-24 border-2 border-red-500/40 rounded-full flex items-center justify-center rotate-12 pointer-events-none">
            <span className="text-red-500/40 font-bold text-xs tracking-widest uppercase text-center leading-tight">绝密<br/>档案</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center space-y-8 relative z-10">
            <div className="w-16 h-16 bg-red-950 border border-red-500/50 text-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.4)]">
              <ShieldAlert size={32} />
            </div>
            
            <div className="w-full">
              <h2 className="text-2xl md:text-3xl font-bold tracking-widest text-red-50 mb-2 uppercase">
                分析报告已生成
              </h2>
              <p className="text-red-500/70 text-[10px] tracking-widest">系统时间: {new Date().toISOString()}</p>
            </div>

            <div className="bg-black w-full p-6 text-left border border-red-900/50 text-red-100 text-[10px] space-y-4 tracking-widest uppercase">
              <div className="flex justify-between border-b border-red-900/30 pb-2">
                <span className="text-red-500/60">模型版本</span>
                <span className="font-bold">ML-PsychoMetrics v4.2</span>
              </div>
              <div className="flex justify-between border-b border-red-900/30 pb-2">
                <span className="text-red-500/60">数据拟合度</span>
                <span className="font-bold text-red-400">99.98% (临界异常)</span>
              </div>
              <div className="flex justify-between border-b border-red-900/30 pb-2">
                <span className="text-red-500/60">测谎程序</span>
                <span className="font-bold text-red-400">已通过</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-500/60">矩阵状态</span>
                <span className="font-bold text-red-400">已锁定</span>
              </div>
            </div>
            
            <div className="py-12 w-full bg-red-950/30 border border-red-500/50 relative shadow-[0_0_20px_rgba(239,68,68,0.2)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-900 px-4 py-1 text-[10px] font-bold text-red-100 uppercase tracking-widest border border-red-50 whitespace-nowrap">
                最终对象分类
              </div>
              <p className="text-4xl md:text-5xl font-black text-red-500 tracking-widest shadow-red-500/50 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] font-sans">
                {gender === 'male' ? '你是男妓。' : '你是妓女。'}
              </p>
            </div>

            <div data-html2canvas-ignore className="w-full flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-1 py-4 border border-cyan-500 bg-cyan-950/30 text-[10px] font-bold text-cyan-400 hover:bg-cyan-900/50 transition-colors uppercase tracking-widest flex items-center justify-center disabled:opacity-50"
              >
                <Download size={14} className="mr-2" />
                {isDownloading ? '正在生成报告...' : '下载鉴定结果'}
              </button>
            </div>
            <div data-html2canvas-ignore className="w-full flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={startTest}
                className="flex-1 py-4 border border-cyan-900 bg-black text-[10px] font-bold text-cyan-500 hover:bg-cyan-950 hover:text-cyan-400 transition-colors uppercase tracking-widest"
              >
                重新初始化测试
              </button>
              <button
                onClick={() => setView('dashboard')}
                className="flex-1 py-4 bg-cyan-600 text-[10px] font-bold text-black hover:bg-cyan-500 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.4)] uppercase tracking-widest"
              >
                返回档案中心
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
