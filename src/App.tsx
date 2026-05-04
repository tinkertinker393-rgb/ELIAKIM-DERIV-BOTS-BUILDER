import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Download, Play, Save, Settings, Sparkles, Terminal, Trash2, Cpu, Activity, Globe } from 'lucide-react';
import { generateBotFromPrompt } from './services/gemini';
import { GeneratedBot } from './types';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [prediction, setPrediction] = useState<number>(5);
  const [isSmartMode, setIsSmartMode] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [bot, setBot] = useState<GeneratedBot | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      let enhancedPrompt = `${prompt}. Important: Use a prediction value of ${prediction} for the trade options.`;
      if (isSmartMode) {
        enhancedPrompt += " Integrate AI-driven market analysis logic, smart risk management, and indicator-based entry filters (like RSI or trend matching). The bot should be optimized for technical stability.";
      }
      const result = await generateBotFromPrompt(enhancedPrompt);
      setBot(result);
    } catch (err) {
      setError('Failed to generate bot. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePresetClick = (type: string) => {
    const presets: Record<string, string> = {
      rsi: "Create an RSI Momentum bot for Volatility 100. Entry signal: RSI (14) crosses high/low thresholds. Use automatic Martingale recovery.",
      vol: "Volatility Spike bot. Analyzes price changes over last 3 ticks. High volatility triggers aggressive entries with a stop-loss safety net.",
      digit: "AI Digit Pattern analyzer. Monitors the last 5 ticks and buys 'Digit Over' only when a specific probability threshold is met.",
      risk: "Advanced Recovery bot using a hybrid Fibonacci-Martingale system. Focuses on capital preservation with a 3-step loss cutoff."
    };
    setPrompt(presets[type] || "");
  };

  const downloadXml = () => {
    if (!bot) return;
    const blob = new Blob([bot.xml], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bot.name.replace(/\s+/g, '_')}.xml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FAFAFA] font-sans selection:bg-[#F27D26] selection:text-black">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#F27D26]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      <header className="relative z-10 border-b border-white/10 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F27D26] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(242,125,38,0.3)]">
              <Cpu size={24} className="text-black" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">BotGen <span className="text-[#F27D26]">Deriv</span></h1>
              <p className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Algorithmic Strategy Lab</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
             <nav className="flex items-center gap-4 text-sm font-medium text-white/60">
               <a href="#" className="hover:text-white transition-colors">Documentation</a>
               <a href="#" className="hover:text-white transition-colors">Templates</a>
               <a href="#" className="hover:text-white transition-colors">History</a>
             </nav>
             <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold hover:bg-white/10 transition-all">
                Sign In
             </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input & Controls */}
        <section className="lg:col-span-7 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#111] border border-white/10 rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-[#F27D26]" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white/60">Define Your Strategy</h2>
            </div>
            
            <textarea
              id="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: Create a Martingale bot for Volatility 100 on Digit Over 5. Start with 1.0 stake and increase by 2x on loss..."
              className="w-full h-40 bg-black/40 border border-white/5 rounded-xl p-4 text-lg focus:outline-none focus:border-[#F27D26]/50 transition-colors resize-none placeholder:text-white/10"
            />

            <div className="mt-4 p-4 bg-white/5 border border-white/5 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#F27D26]">Smart Analysis Mode</label>
                  <p className="text-[10px] text-white/20">Enable advanced indicator filtering and pattern recognition</p>
                </div>
                <button 
                  onClick={() => setIsSmartMode(!isSmartMode)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${isSmartMode ? 'bg-[#F27D26]' : 'bg-white/10'}`}
                >
                  <motion.div 
                    animate={{ x: isSmartMode ? 20 : 2 }}
                    className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                  />
                </button>
              </div>

              <div className="pt-2 border-t border-white/5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 block mb-2">AI Strategy Presets</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'rsi', name: 'RSI Momentum', icon: <Activity size={12} /> },
                    { id: 'vol', name: 'Volatility Spike', icon: <Sparkles size={12} /> },
                    { id: 'digit', name: 'Digit Pattern AI', icon: <Cpu size={12} /> },
                    { id: 'risk', name: 'Loss Recovery+', icon: <Settings size={12} /> },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handlePresetClick(p.id)}
                      className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-lg text-[10px] font-bold flex items-center gap-2 hover:bg-[#F27D26]/20 hover:border-[#F27D26]/40 transition-all"
                    >
                      {p.icon}
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40">Default Prediction</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="range"
                    min="0"
                    max="9"
                    step="1"
                    value={prediction}
                    onChange={(e) => setPrediction(parseInt(e.target.value))}
                    className="w-32 accent-[#F27D26]"
                  />
                  <span className="text-xl font-mono text-[#F27D26]">{prediction}</span>
                </div>
              </div>
              <p className="text-[10px] text-white/20 max-w-[150px] italic">
                This value will be used as the base prediction for Over/Under trades.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-[10px] text-white/40 font-mono">
                <span className="flex items-center gap-1"><Globe size={12} /> Global Markets</span>
                <span className="flex items-center gap-1"><Activity size={12} /> Live Ticks</span>
              </div>
              
              <button
                id="generate-btn"
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
                  isGenerating || !prompt.trim() 
                    ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                    : 'bg-[#F27D26] text-black hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(242,125,38,0.4)]'
                }`}
              >
                {isGenerating ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Settings size={20} />
                    </motion.div>
                    Compiling Logic...
                  </>
                ) : (
                  <>
                    <Play size={20} fill="currentColor" />
                    Generate Bot
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#111] border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-[#F27D26]/40 transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-[#F27D26]/20 transition-colors">
                <Bot size={20} className="text-white/60 group-hover:text-[#F27D26]" />
              </div>
              <h3 className="text-xs font-bold mb-1">Standard Templates</h3>
              <p className="text-[10px] text-white/30">Browse proven strategies</p>
            </div>
            <div className="bg-[#111] border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-[#F27D26]/40 transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-[#F27D26]/20 transition-colors">
                <Terminal size={20} className="text-white/60 group-hover:text-[#F27D26]" />
              </div>
              <h3 className="text-xs font-bold mb-1">Advanced Mode</h3>
              <p className="text-[10px] text-white/30">Edit raw Blockly logic</p>
            </div>
          </div>
        </section>

        {/* Right Column: Preview & Output */}
        <section className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            {!bot && !isGenerating && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-3xl"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <Bot size={32} className="text-white/20" />
                </div>
                <h3 className="text-lg font-semibold text-white/40">Hardware Ready</h3>
                <p className="text-sm text-white/20 max-w-xs mt-2">Enter a prompt on the left to synthesize a new trading bot strategy.</p>
              </motion.div>
            )}

            {isGenerating && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="bg-[#111] border border-white/10 rounded-2xl p-8 space-y-6"
              >
                <div className="flex items-center justify-between">
                   <div className="h-4 w-24 bg-white/5 rounded animate-pulse" />
                   <div className="h-4 w-12 bg-white/5 rounded animate-pulse" />
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
                  <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse" />
                  <div className="h-4 w-4/6 bg-white/5 rounded animate-pulse" />
                </div>
                <div className="pt-6 flex justify-center">
                  <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-[-10px] bg-[#F27D26] blur-xl rounded-full"
                    />
                    <div className="relative bg-black w-20 h-20 rounded-2xl flex items-center justify-center border border-white/10">
                      <Cpu size={32} className="text-[#F27D26]" />
                    </div>
                  </div>
                </div>
                <p className="text-center text-[10px] uppercase tracking-widest text-[#F27D26] font-bold">Synthesizing XML Blocks...</p>
              </motion.div>
            )}

            {bot && !isGenerating && (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                <div className="bg-white/5 p-4 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Save size={16} className="text-green-400" />
                    <span className="text-xs font-bold uppercase tracking-wider">{bot.name}</span>
                  </div>
                  <button 
                    onClick={() => setBot(null)}
                    className="text-white/20 hover:text-white transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Logic Summary</h3>
                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl">
                      <p className="text-sm font-medium leading-relaxed text-white/80">{bot.strategy}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Capabilities</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-xs text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Automated Trade Routing
                      </li>
                      <li className="flex items-center gap-2 text-xs text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        Dynamic Money Management
                      </li>
                      <li className="flex items-center gap-2 text-xs text-white/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        Advanced Error Recovery
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 space-y-3">
                    <button
                      id="download-btn"
                      onClick={downloadXml}
                      className="w-full py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#F27D26] hover:text-black transition-all active:scale-[0.98]"
                    >
                      <Download size={20} />
                      Download .XML Bot
                    </button>
                    <p className="text-[10px] text-center text-white/20 italic">
                      Ready to import at app.deriv.com/bot
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              {error}
            </motion.div>
          )}

          <div className="p-6 bg-[#0A0A0A] border border-white/5 rounded-2xl space-y-4">
             <div className="flex items-center gap-2 text-white/40">
               <Settings size={14} />
               <span className="text-[10px] uppercase font-bold tracking-widest">Global Constraints</span>
             </div>
             <div className="space-y-3">
               {[
                 { label: 'Default Stake', value: '$1.00' },
                 { label: 'Max Win Limit', value: 'Unlimited' },
                 { label: 'Platform version', value: 'DBot v2.0' },
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center justify-between text-[11px]">
                   <span className="text-white/20">{item.label}</span>
                   <span className="text-white/60 font-mono italic">{item.value}</span>
                 </div>
               ))}
             </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 max-w-7xl mx-auto px-4 py-8 border-t border-white/10 mt-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-white/20 uppercase tracking-widest">© 2026 Deriv Bot Synthesis Engine. For educational purposes only.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-[10px] text-white/20 hover:text-white uppercase tracking-wider font-bold transition-colors">Privacy</a>
          <a href="#" className="text-[10px] text-white/20 hover:text-white uppercase tracking-wider font-bold transition-colors">Terms</a>
          <a href="#" className="text-[10px] text-white/20 hover:text-white uppercase tracking-wider font-bold transition-colors">Discord</a>
        </div>
      </footer>
    </div>
  );
}
