import React from 'react';
import { motion } from 'motion/react';
import { Download, Maximize2, Layers } from 'lucide-react';
import { AD_MEDIUMS } from '../types';

interface GalleryProps {
  images: Record<string, string>;
  isLoading: boolean;
}

export const Gallery: React.FC<GalleryProps> = ({ images, isLoading }) => {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {AD_MEDIUMS.map((medium, index) => {
          const imageUrl = images[medium.id];
          
          return (
            <motion.div
              key={medium.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={medium.id === 'billboard' ? 'lg:col-span-2' : ''}
            >
              <div className="group relative bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white border border-zinc-200 rounded-lg flex items-center justify-center text-zinc-600 shadow-sm">
                      <Layers size={14} />
                    </div>
                    <span className="font-semibold text-zinc-900">{medium.label}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-white rounded-lg text-zinc-400 hover:text-zinc-900 transition-colors">
                      <Download size={18} />
                    </button>
                    <button className="p-2 hover:bg-white rounded-lg text-zinc-400 hover:text-zinc-900 transition-colors">
                      <Maximize2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="relative aspect-video bg-zinc-100 flex items-center justify-center overflow-hidden">
                  {imageUrl ? (
                    <motion.img
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      src={imageUrl}
                      alt={medium.label}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-4 text-zinc-400">
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-12 h-12 bg-zinc-200 rounded-full"
                      />
                      <span className="text-sm font-medium">Generating {medium.label}...</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
