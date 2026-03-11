'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github, Activity } from 'lucide-react';
import { EXPERIMENTS } from '@/constants/data';

// Framer Motion configuration for the staggered grid entrance
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15 // Time between each card animating in
    }
  }
};

// Typed as Variants to resolve TypeScript errors
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function ExperimentsPage() {
  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      
      {/* Header Section */}
      <div className="mb-10 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3 text-lab-cyan mb-2">
          <Activity className="w-6 h-6 animate-pulse-slow" />
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Deployed Experiments</h1>
        </div>
        <p className="text-lab-muted font-mono text-sm">
          &gt; QUERYING DATABASE... {EXPERIMENTS.length} RECORDS FOUND.
        </p>
      </div>

      {/* The Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
      >
        {EXPERIMENTS.map((exp) => (
          <motion.div key={exp.id} variants={itemVariants} className="group lab-card-glow rounded-xl flex flex-col h-full">
            
            {/* ZONE 1: Clickable Area navigating to the Dynamic Route */}
            <Link href={`/experiments/${exp.id}`} className="flex flex-col flex-1 relative z-20 outline-none">
              
              {/* Card Header & Image */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-[#0a0a0f] border-b border-white/10 shrink-0">
                {/* Cyan overlay to make the image fit the lab theme */}
                <div className="absolute inset-0 bg-lab-cyan/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay pointer-events-none" />
                
                {exp.image ? (
                  <Image 
                    src={exp.image} 
                    alt={exp.name} 
                    fill 
                    className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-mono text-lab-muted">
                    [NO_VISUAL_DATA]
                  </div>
                )}
                
                {/* Experiment ID Badge */}
                <div className="absolute top-4 left-4 z-20 bg-black/80 border border-lab-cyan/30 text-lab-cyan font-mono text-xs px-2 py-1 rounded backdrop-blur-md">
                  EXP_#{exp.id}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 pb-4 flex flex-col flex-1 bg-lab-panel">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-wide group-hover:text-lab-cyan transition-colors">{exp.name}</h2>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-1">
                  {exp.log}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, idx) => (
                    <span key={idx} className="text-[10px] sm:text-xs font-mono px-2 py-1 bg-lab-cyan/5 text-lab-cyan border border-lab-cyan/20 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>

            {/* ZONE 2: Action Buttons (Kept separate to prevent nested <a> tags) */}
            <div className="p-6 pt-4 flex items-center gap-4 border-t border-white/10 mt-auto bg-lab-panel rounded-b-xl relative z-20">
              {exp.liveLink && (
                <a 
                  href={exp.liveLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-lab-cyan/10 hover:bg-lab-cyan text-lab-cyan hover:text-black border border-lab-cyan/50 px-4 py-2 rounded transition-all font-mono text-xs uppercase tracking-wider"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              
              {exp.repoLink && (
                <a 
                  href={exp.repoLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-gray-300 border border-white/20 px-4 py-2 rounded transition-all font-mono text-xs uppercase tracking-wider"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
            </div>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}