import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Box, Sparkles, ArrowRight } from 'lucide-react';

interface ProductInputProps {
  onGenerate: (description: string) => void;
  isLoading: boolean;
}

export const ProductInput: React.FC<ProductInputProps> = ({ onGenerate, isLoading }) => {
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim() && !isLoading) {
      onGenerate(description);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-xl shadow-zinc-200/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Box size={20} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">Product Blueprint</h2>
            <p className="text-zinc-500 text-sm">Describe your product in detail to begin the branding process.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., A minimalist matte black espresso machine with copper accents and a wooden handle..."
            className="w-full min-h-[160px] p-6 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all resize-none text-lg font-sans placeholder:text-zinc-400"
            disabled={isLoading}
          />
          
          <button
            type="submit"
            disabled={isLoading || !description.trim()}
            className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 disabled:bg-zinc-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
                <Sparkles size={20} />
              </motion.div>
            ) : (
              <>
                <span>Generate Brand Assets</span>
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>
      </div>
      
      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        {['No People', 'Consistent Design', 'High Fidelity'].map((tag) => (
          <div key={tag} className="px-4 py-2 bg-white border border-zinc-100 rounded-full text-xs font-medium text-zinc-500 shadow-sm">
            {tag}
          </div>
        ))}
      </div>
    </motion.div>
  );
};
