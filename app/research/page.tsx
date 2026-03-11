'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, Calendar, Tag, ChevronRight } from 'lucide-react';
import { RESEARCH_NOTES } from '@/constants/data';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function ResearchNotesPage() {
  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      
      {/* Header Section */}
      <div className="mb-10 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3 text-lab-cyan mb-2">
          <BookOpen className="w-6 h-6 animate-pulse-slow" />
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Research Archives</h1>
        </div>
        <p className="text-lab-muted font-mono text-sm">
          &gt; ACCESSING TECHNICAL DOCUMENTATION... {RESEARCH_NOTES.length} LOGS RETRIEVED.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {RESEARCH_NOTES.map((note, idx) => (
          <motion.div key={idx} variants={itemVariants} className="group lab-card-glow rounded-xl flex flex-col h-full overflow-hidden">
            
            {/* Visual Data Header */}
            <div className="relative h-48 w-full bg-[#0a0a0f] border-b border-white/10">
              <div className="absolute inset-0 bg-lab-violet/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay pointer-events-none" />
              {note.image ? (
                <Image src={note.image} alt={note.title} fill className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-mono text-lab-muted">
                  [NO_IMAGE_DATA]
                </div>
              )}
              {/* Publication Date Badge */}
              <div className="absolute top-3 right-3 z-20 bg-black/80 border border-white/10 text-gray-300 font-mono text-[10px] px-2 py-1 rounded backdrop-blur-md flex items-center gap-1.5 uppercase">
                <Calendar className="w-3 h-3 text-lab-violet" />
                {note.publishedAt}
              </div>
            </div>

            {/* Note Content */}
            <div className="p-6 flex flex-col flex-1 relative z-20 bg-lab-panel">
              <h2 className="text-xl font-bold text-white mb-3 tracking-wide line-clamp-2">{note.title}</h2>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-1 line-clamp-3">
                {note.abstract}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {note.tags.map((tag, i) => (
                  <span key={i} className="flex items-center gap-1 text-[10px] font-mono px-2 py-1 bg-[#0a0a0f] text-lab-muted border border-white/10 rounded uppercase">
                    <Tag className="w-3 h-3 text-lab-cyan" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Button (Placeholder for an actual blog link if you add them later) */}
              <button className="w-full flex items-center justify-between text-lab-violet hover:text-white border border-lab-violet/30 hover:border-lab-violet hover:bg-lab-violet/10 px-4 py-2.5 rounded transition-all font-mono text-xs uppercase tracking-wider group/btn mt-auto">
                Decrypt Full Log
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}