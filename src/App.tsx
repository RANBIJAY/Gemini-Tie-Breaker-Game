import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, RefreshCw, ChevronLeft, Github } from 'lucide-react';
import { DecisionInput } from './components/DecisionInput';
import { AnalysisView } from './components/AnalysisView';
import { analyzeDecision } from './services/geminiService';
import { AnalysisResult } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (decision: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeDecision(decision);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFC] text-zinc-900 selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="border-b border-zinc-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={reset}
          >
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white group-hover:scale-105 transition-transform">
              <Scale size={18} />
            </div>
            <span className="font-serif italic text-xl tracking-tight">The Tiebreaker</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-black transition-colors">How it works</a>
            <a href="#" className="hover:text-black transition-colors">Examples</a>
            <button className="px-4 py-1.5 border border-zinc-200 rounded-full hover:border-zinc-900 hover:text-black transition-all">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-24">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="input-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-6">
                <motion.h1 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-6xl md:text-8xl font-serif font-medium tracking-tighter leading-[0.9]"
                >
                  Decide <br />
                  <span className="italic text-zinc-400">with clarity.</span>
                </motion.h1>
                <p className="text-xl text-zinc-500 max-w-xl mx-auto font-sans">
                  The Tiebreaker uses AI to dissect your dilemmas through structured analysis. Stop overthinking, start deciding.
                </p>
              </div>

              <DecisionInput onAnalyze={handleAnalyze} isLoading={isLoading} />

              {error && (
                <div className="text-center text-rose-500 font-medium bg-rose-50 p-4 rounded-xl max-w-md mx-auto border border-rose-100">
                  {error}
                </div>
              )}

              {/* Feature Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-zinc-100">
                {[
                  { title: 'Pros & Cons', desc: 'Balanced views for simple choices.' },
                  { title: 'Comparison Tables', desc: 'Side-by-side feature matching.' },
                  { title: 'SWOT Analysis', desc: 'Strategic depth for big moves.' },
                ].map((f, i) => (
                  <div key={i} className="space-y-2">
                    <h3 className="font-serif italic text-lg">{f.title}</h3>
                    <p className="text-zinc-400 text-sm">{f.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="flex justify-between items-center">
                <button 
                  onClick={reset}
                  className="flex items-center gap-2 text-zinc-400 hover:text-black transition-colors group"
                >
                  <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  <span>New Decision</span>
                </button>
                <button 
                  onClick={() => handleAnalyze(result.title)} // Re-run analysis
                  className="flex items-center gap-2 text-zinc-400 hover:text-black transition-colors"
                >
                  <RefreshCw size={18} />
                  <span>Refresh Analysis</span>
                </button>
              </div>

              <AnalysisView result={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Scale size={16} />
            <span className="font-serif italic">The Tiebreaker</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-400">
            <a href="#" className="hover:text-black transition-colors">Privacy</a>
            <a href="#" className="hover:text-black transition-colors">Terms</a>
            <a href="#" className="hover:text-black transition-colors flex items-center gap-1">
              <Github size={14} />
              Source
            </a>
          </div>
          <p className="text-xs text-zinc-300 font-mono">
            POWERED BY GEMINI 3.1 PRO
          </p>
        </div>
      </footer>
    </div>
  );
}
