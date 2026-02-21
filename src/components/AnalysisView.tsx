import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Target, TrendingUp, AlertTriangle, Zap, Table as TableIcon } from 'lucide-react';
import { AnalysisResult, AnalysisType } from '../types';
import { cn } from '../utils';

interface AnalysisViewProps {
  result: AnalysisResult;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ result }) => {
  const renderProsCons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-6 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
        <div className="flex items-center gap-2 mb-4 text-emerald-700 font-semibold uppercase tracking-wider text-xs">
          <CheckCircle2 size={16} />
          <span>Pros</span>
        </div>
        <ul className="space-y-3">
          {result.data.pros.map((pro: string, i: number) => (
            <motion.li 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="flex gap-3 text-zinc-700 leading-relaxed"
            >
              <span className="text-emerald-500 mt-1">•</span>
              {pro}
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="p-6 bg-rose-50/50 border border-rose-100 rounded-2xl">
        <div className="flex items-center gap-2 mb-4 text-rose-700 font-semibold uppercase tracking-wider text-xs">
          <XCircle size={16} />
          <span>Cons</span>
        </div>
        <ul className="space-y-3">
          {result.data.cons.map((con: string, i: number) => (
            <motion.li 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="flex gap-3 text-zinc-700 leading-relaxed"
            >
              <span className="text-rose-500 mt-1">•</span>
              {con}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderTable = () => (
    <div className="overflow-x-auto border border-zinc-100 rounded-2xl bg-white shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-zinc-50 border-bottom border-zinc-100">
            <th className="p-4 font-serif italic text-zinc-500 text-sm">Feature</th>
            {result.data.headers.map((header: string, i: number) => (
              <th key={i} className="p-4 font-sans font-semibold text-zinc-900">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {result.data.rows.map((row: any, i: number) => (
            <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
              <td className="p-4 font-medium text-zinc-600 bg-zinc-50/30">{row.feature}</td>
              {row.values.map((val: string, j: number) => (
                <td key={j} className="p-4 text-zinc-700">{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderSWOT = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { label: 'Strengths', icon: <Zap className="text-amber-500" />, data: result.data.strengths, color: 'bg-amber-50/50 border-amber-100' },
        { label: 'Weaknesses', icon: <AlertTriangle className="text-zinc-500" />, data: result.data.weaknesses, color: 'bg-zinc-50/50 border-zinc-100' },
        { label: 'Opportunities', icon: <TrendingUp className="text-blue-500" />, data: result.data.opportunities, color: 'bg-blue-50/50 border-blue-100' },
        { label: 'Threats', icon: <Target className="text-rose-500" />, data: result.data.threats, color: 'bg-rose-50/50 border-rose-100' },
      ].map((section, idx) => (
        <div key={idx} className={cn("p-6 border rounded-2xl", section.color)}>
          <div className="flex items-center gap-2 mb-4 font-semibold uppercase tracking-wider text-xs text-zinc-600">
            {section.icon}
            <span>{section.label}</span>
          </div>
          <ul className="space-y-2">
            {section.data.map((item: string, i: number) => (
              <li key={i} className="text-zinc-700 text-sm leading-relaxed flex gap-2">
                <span className="opacity-30">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl mx-auto space-y-8"
    >
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif font-medium tracking-tight text-zinc-900">
          {result.title}
        </h2>
        <p className="text-zinc-500 max-w-2xl mx-auto leading-relaxed">
          {result.summary}
        </p>
      </div>

      <div className="relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-zinc-900 text-white text-[10px] font-mono uppercase tracking-widest rounded-full z-10 shadow-lg">
          {result.type.replace('_', ' ')} Analysis
        </div>
        
        <div className="pt-4">
          {result.type === AnalysisType.PROS_CONS && renderProsCons()}
          {result.type === AnalysisType.COMPARISON_TABLE && renderTable()}
          {result.type === AnalysisType.SWOT && renderSWOT()}
        </div>
      </div>
    </motion.div>
  );
};
