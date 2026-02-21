import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Box, RefreshCw, ChevronLeft, Sparkles, Wand2, Layers } from 'lucide-react';
import { ProductInput } from './components/ProductInput';
import { Gallery } from './components/Gallery';
import { generateProductSpecs, generateAdImage } from './services/geminiService';
import { AD_MEDIUMS } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [specs, setSpecs] = useState<string | null>(null);
  const [images, setImages] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (description: string) => {
    setIsLoading(true);
    setError(null);
    setImages({});
    try {
      // Step 1: Generate consistent visual specs
      const productSpecs = await generateProductSpecs(description);
      setSpecs(productSpecs);

      // Step 2: Generate images for each medium
      // We do this sequentially to avoid hitting rate limits too hard, 
      // but we could also do Promise.all if the API allows.
      for (const medium of AD_MEDIUMS) {
        try {
          const imageUrl = await generateAdImage(
            productSpecs, 
            medium.id, 
            medium.aspect as any
          );
          setImages(prev => ({ ...prev, [medium.id]: imageUrl }));
        } catch (imgErr) {
          console.error(`Failed to generate ${medium.id}:`, imgErr);
        }
      }
    } catch (err) {
      console.error(err);
      setError("Failed to build brand assets. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setSpecs(null);
    setImages({});
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-zinc-900 selection:bg-indigo-600 selection:text-white">
      {/* Navigation */}
      <nav className="border-b border-zinc-200 bg-white/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={reset}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-all shadow-lg shadow-indigo-100">
              <Box size={22} />
            </div>
            <span className="font-bold text-2xl tracking-tight text-zinc-900">Brand Builder</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">Showcase</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a>
            <button className="px-6 py-2.5 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <AnimatePresence mode="wait">
          {!specs ? (
            <motion.div
              key="input-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              <div className="text-center space-y-6">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold tracking-wide uppercase"
                >
                  <Wand2 size={14} />
                  <span>AI-Powered Visualization</span>
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 leading-[1.1]">
                  Visualize your product <br />
                  <span className="text-indigo-600">everywhere.</span>
                </h1>
                <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-medium">
                  Transform a simple description into a consistent multi-channel advertising campaign. No photography needed.
                </p>
              </div>

              <ProductInput onGenerate={handleGenerate} isLoading={isLoading} />

              {error && (
                <div className="text-center text-rose-500 font-bold bg-rose-50 p-6 rounded-2xl max-w-md mx-auto border border-rose-100 shadow-sm">
                  {error}
                </div>
              )}

              {/* Steps */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12">
                {[
                  { icon: <Sparkles className="text-indigo-500" />, title: 'Describe', desc: 'Detail your product features, colors, and materials.' },
                  { icon: <Box className="text-indigo-500" />, title: 'Consistent', desc: 'AI maintains product identity across all generated shots.' },
                  { icon: <Layers className="text-indigo-500" />, title: 'Multi-Channel', desc: 'See your brand on billboards, news, and social media.' },
                ].map((step, i) => (
                  <div key={i} className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center shadow-sm">
                      {step.icon}
                    </div>
                    <h3 className="font-bold text-lg">{step.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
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
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <button 
                    onClick={reset}
                    className="flex items-center gap-2 text-zinc-400 hover:text-indigo-600 transition-colors group mb-2"
                  >
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-bold">Back to Blueprint</span>
                  </button>
                  <h2 className="text-3xl font-extrabold text-zinc-900">Brand Campaign</h2>
                </div>
                <button 
                  onClick={() => handleGenerate(specs)} // Re-run with specs
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-zinc-200 rounded-2xl text-zinc-600 hover:text-indigo-600 hover:border-indigo-200 transition-all font-bold shadow-sm disabled:opacity-50"
                >
                  <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
                  <span>Regenerate All</span>
                </button>
              </div>

              <Gallery images={images} isLoading={isLoading} />
              
              <div className="p-8 bg-white border border-zinc-200 rounded-3xl shadow-sm">
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Visual Specifications</h3>
                <div className="prose prose-zinc max-w-none text-zinc-600 font-medium leading-relaxed">
                  {specs.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Box size={16} />
            </div>
            <span className="font-bold text-xl">Brand Builder</span>
          </div>
          <div className="flex gap-12 text-sm font-bold text-zinc-400">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
          <p className="text-xs font-bold text-zinc-300 tracking-widest uppercase">
            Powered by Nano-Banana
          </p>
        </div>
      </footer>
    </div>
  );
}
