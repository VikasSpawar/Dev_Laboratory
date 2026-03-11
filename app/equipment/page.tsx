'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { Cpu, Server, Wrench, Code2, Dna } from 'lucide-react';
import { LABORATORY_EQUIPMENT } from '@/constants/data';

// Helper to assign specific icons and colors based on the equipment category
const getCategoryConfig = (category: string) => {
  switch (category) {
    case 'Language': 
      return { icon: <Code2 className="w-4 h-4" />, color: 'text-lab-cyan', border: 'border-lab-cyan/30', bg: 'bg-lab-cyan/10' };
    case 'Framework': 
      return { icon: <Cpu className="w-4 h-4" />, color: 'text-lab-violet', border: 'border-lab-violet/30', bg: 'bg-lab-violet/10' };
    case 'Database': 
      return { icon: <Server className="w-4 h-4" />, color: 'text-green-400', border: 'border-green-400/30', bg: 'bg-green-400/10' };
    case 'Tool': 
      return { icon: <Wrench className="w-4 h-4" />, color: 'text-gray-300', border: 'border-gray-500/30', bg: 'bg-gray-500/10' };
    default: 
      return { icon: <Cpu className="w-4 h-4" />, color: 'text-lab-cyan', border: 'border-lab-cyan/30', bg: 'bg-lab-cyan/10' };
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function EquipmentPage() {
  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      
      {/* Header Section */}
      <div className="mb-10 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3 text-lab-cyan mb-2">
          <Dna className="w-6 h-6 animate-pulse-slow" />
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Hardware & Equipment</h1>
        </div>
        <p className="text-lab-muted font-mono text-sm">
          &gt; SCANNING TECH STACK... {LABORATORY_EQUIPMENT.length} MODULES ONLINE.
        </p>
      </div>

      {/* The Equipment Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {LABORATORY_EQUIPMENT.map((item, idx) => {
          const config = getCategoryConfig(item.category);
          
          return (
            <motion.div 
              key={idx} 
              variants={itemVariants} 
              className="group lab-card-glow rounded-xl p-5 flex flex-col gap-4 relative"
            >
              {/* Top Row: Icon, Name, and Category Pill */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {/* SVG Icon Container */}
                  <div className={`p-2 rounded-lg border ${config.border} ${config.bg}`}>
                    {/* Fallback to Lucide icon if SVG path fails */}
                    {item.iconPath ? (
                      <div className="relative w-6 h-6">
                        <Image src={item.iconPath} alt={item.name} fill className="object-contain" />
                      </div>
                    ) : (
                      config.icon
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white tracking-wide">{item.name}</h2>
                    <p className="text-gray-400 text-xs mt-1">{item.description}</p>
                  </div>
                </div>
              </div>

              {/* Middle Row: Category Badge & Metric */}
              <div className="flex items-center justify-between mt-2 font-mono text-xs uppercase tracking-wider">
                <span className={`flex items-center gap-1.5 ${config.color}`}>
                  {config.icon}
                  {item.category}
                </span>
                <span className="text-lab-muted">
                  EFFICIENCY: <span className="text-white">{item.efficiency}%</span>
                </span>
              </div>

              {/* Bottom Row: Animated Power Output Bar */}
              <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  className={`h-full ${item.category === 'Language' ? 'bg-lab-cyan shadow-[0_0_10px_rgba(0,245,255,0.8)]' : 
                               item.category === 'Framework' ? 'bg-lab-violet shadow-[0_0_10px_rgba(124,58,237,0.8)]' : 
                               item.category === 'Database' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 
                               'bg-gray-300 shadow-[0_0_10px_rgba(209,213,219,0.8)]'}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.efficiency}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + (idx * 0.1) }}
                />
              </div>

            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}