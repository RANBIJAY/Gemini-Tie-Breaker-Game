import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface DecisionInputProps {
  onAnalyze: (decision: string) => void;
  isLoading: boolean;
}

export const DecisionInput: React.FC<DecisionInputProps> = ({ onAnalyze, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onAnalyze(input);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="relative group">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Should I move to Tokyo or stay in New York? / Should I quit my job to start a bakery?"
          className="w-full min-h-[120px] p-6 bg-white border border-black/10 rounded-2xl shadow-sm focus:ring-2 focus:ring-black/5 focus:border-black/20 outline-none transition-all resize-none text-lg font-sans"
          disabled={isLoading}
        />
        <div className="absolute bottom-4 right-4 flex items-center gap-3">
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-xl font-medium hover:bg-zinc-800 disabled:bg-zinc-300 disabled:cursor-not-allowed transition-colors shadow-lg shadow-black/10"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
                <Sparkles size={18} />
              </motion.div>
            ) : (
              <>
                <span>Analyze</span>
                <Send size={16} />
              </>
            )}
          </button>
        </div>
      </form>
      <p className="mt-4 text-center text-zinc-400 text-sm font-sans italic">
        Describe your dilemma, options, or a simple yes/no question.
      </p>
    </motion.div>
  );
};
