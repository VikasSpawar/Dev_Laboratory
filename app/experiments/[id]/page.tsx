'use client';

import React from 'react';
import { motion, Variants} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  ArrowLeft, 
  Target, 
  Lightbulb, 
  CheckCircle, 
  ExternalLink, 
  Github, 
  Database 
} from 'lucide-react';
import { EXPERIMENTS } from '@/constants/data';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

// Next.js 15+ requires params to be handled as a Promise
export default function ExperimentDetail({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap the params using React.use()
  const resolvedParams = React.use(params);
  
  // Find the specific experiment from our data core
  const experiment = EXPERIMENTS.find((exp) => exp.id === resolvedParams.id);

  if (!experiment) {
    notFound(); // Triggers the Next.js 404 page if the ID doesn't exist
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-8">
      
      {/* 1. Navigation & Header */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
        <Link 
          href="/experiments" 
          className="inline-flex items-center gap-2 text-lab-muted hover:text-lab-cyan transition-colors font-mono text-xs uppercase tracking-wider mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Return to Laboratory
        </Link>
        
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-lab-cyan/10 text-lab-cyan border border-lab-cyan/30 px-2 py-1 rounded font-mono text-[10px] uppercase">
                EXP_#{experiment.id}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{experiment.name}</h1>
            </div>
            <p className="text-gray-400 text-sm">{experiment.log}</p>
          </div>
          
          {/* Action Buttons (Desktop) */}
          <div className="hidden sm:flex gap-3">
            {experiment.liveLink && (
              <a href={experiment.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-lab-cyan/10 hover:bg-lab-cyan text-lab-cyan hover:text-black border border-lab-cyan/50 px-4 py-2 rounded transition-all font-mono text-xs uppercase tracking-wider">
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
            {experiment.repoLink && (
              <a href={experiment.repoLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-transparent hover:bg-white/10 text-gray-300 border border-white/20 px-4 py-2 rounded transition-all font-mono text-xs uppercase tracking-wider">
                <Github className="w-4 h-4" /> Source Code
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* 2. Visual Data (Image) */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full h-64 sm:h-96 relative rounded-xl overflow-hidden border border-white/10 mb-10 group">
        <div className="absolute inset-0 bg-lab-cyan/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay pointer-events-none" />
        {experiment.image ? (
          <Image src={experiment.image} alt={experiment.name} fill className="object-cover opacity-80" priority />
        ) : (
          <div className="w-full h-full bg-[#0a0a0f] flex items-center justify-center font-mono text-lab-muted">
            [NO_VISUAL_DATA_AVAILABLE]
          </div>
        )}
      </motion.div>

      {/* 3. The Scientific Method Layout */}
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: The Narrative (Problem/Hypothesis/Results) */}
        <div className="md:col-span-2 space-y-8">
          
          <motion.section variants={itemVariants} className="lab-card-glow rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-yellow-500">
              <Target className="w-5 h-5" />
              <h2 className="font-mono text-sm tracking-widest uppercase">Problem_Identified</h2>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{experiment.details.problem}</p>
          </motion.section>

          <motion.section variants={itemVariants} className="lab-card-glow rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-lab-violet">
              <Lightbulb className="w-5 h-5" />
              <h2 className="font-mono text-sm tracking-widest uppercase">Hypothesis_&_Architecture</h2>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{experiment.details.hypothesis}</p>
          </motion.section>

          <motion.section variants={itemVariants} className="lab-card-glow rounded-xl p-6 border-l-4 border-l-green-500">
            <div className="flex items-center gap-2 mb-4 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <h2 className="font-mono text-sm tracking-widest uppercase">Experiment_Results</h2>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{experiment.details.results}</p>
          </motion.section>

        </div>

        {/* Right Column: Technical Specifications */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="lab-card-glow rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-lab-cyan">
              <Database className="w-5 h-5" />
              <h2 className="font-mono text-sm tracking-widest uppercase">Tech_Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {experiment.tech.map((tech, idx) => (
                <span key={idx} className="text-xs font-mono px-3 py-1.5 bg-[#0a0a0f] text-gray-300 border border-white/10 rounded">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons (Mobile View Fallback) */}
          <div className="flex flex-col gap-3 sm:hidden">
            {experiment.liveLink && (
              <a href={experiment.liveLink} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-lab-cyan/10 text-lab-cyan border border-lab-cyan/50 px-4 py-3 rounded font-mono text-xs uppercase tracking-wider">
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
            {experiment.repoLink && (
              <a href={experiment.repoLink} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-transparent text-gray-300 border border-white/20 px-4 py-3 rounded font-mono text-xs uppercase tracking-wider">
                <Github className="w-4 h-4" /> Source Code
              </a>
            )}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}