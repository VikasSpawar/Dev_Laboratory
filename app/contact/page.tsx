'use client';

import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Radio, Send, CheckCircle2, ShieldAlert, TerminalSquare } from 'lucide-react';
import { TRANSMISSION_NODES } from '@/constants/data';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function ContactPage() {
  const [status, setStatus] = useState<'IDLE' | 'TRANSMITTING' | 'SUCCESS'>('IDLE');

  const handleTransmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('TRANSMITTING');
    
    // Simulating a network request and "encryption" sequence
    await new Promise(res => setTimeout(res, 2000));
    setStatus('SUCCESS');

    // Reset after showing success message
    setTimeout(() => setStatus('IDLE'), 5000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      
      {/* Header Section */}
      <div className="mb-10 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3 text-lab-cyan mb-2">
          <Radio className="w-6 h-6 animate-pulse-slow" />
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Communications Uplink</h1>
        </div>
        <p className="text-lab-muted font-mono text-sm">
          &gt; ESTABLISHING SECURE CONNECTION TO LEAD ENGINEER...
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-5 gap-8"
      >
        
        {/* Left: Transmission Form (Takes up 3 columns) */}
        <motion.div variants={itemVariants} className="lg:col-span-3 lab-card-glow rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
            <ShieldAlert className="w-5 h-5 text-yellow-500" />
            <h2 className="font-mono text-yellow-500 text-sm tracking-widest uppercase">Encrypted_Channel_Active</h2>
          </div>

          <form onSubmit={handleTransmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-lab-muted uppercase tracking-wider">Originator_Identity</label>
                <input 
                  type="text" 
                  required
                  disabled={status !== 'IDLE'}
                  placeholder="Enter Name..."
                  className="w-full bg-[#0a0a0f] border border-white/10 focus:border-lab-cyan/50 rounded p-3 text-white font-mono text-sm outline-none transition-colors disabled:opacity-50"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="font-mono text-xs text-lab-muted uppercase tracking-wider">Return_Frequency (Email)</label>
                <input 
                  type="email" 
                  required
                  disabled={status !== 'IDLE'}
                  placeholder="Enter Email..."
                  className="w-full bg-[#0a0a0f] border border-white/10 focus:border-lab-cyan/50 rounded p-3 text-white font-mono text-sm outline-none transition-colors disabled:opacity-50"
                />
              </div>
            </div>

            {/* Message Input */}
            <div className="space-y-2">
              <label className="font-mono text-xs text-lab-muted uppercase tracking-wider">Data_Payload (Message)</label>
              <textarea 
                required
                disabled={status !== 'IDLE'}
                rows={5}
                placeholder="Type transmission here..."
                className="w-full bg-[#0a0a0f] border border-white/10 focus:border-lab-cyan/50 rounded p-3 text-white font-mono text-sm outline-none transition-colors resize-none disabled:opacity-50 custom-scrollbar"
              />
            </div>

            {/* Dynamic Submit Button */}
            <button 
              type="submit"
              disabled={status !== 'IDLE'}
              className={`w-full relative overflow-hidden flex items-center justify-center gap-3 py-4 rounded font-mono uppercase tracking-widest transition-all duration-300
                ${status === 'IDLE' ? 'bg-lab-cyan/10 hover:bg-lab-cyan text-lab-cyan hover:text-black border border-lab-cyan/50' : 
                  status === 'TRANSMITTING' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 cursor-wait' : 
                  'bg-green-500/20 text-green-400 border border-green-500/50'}`}
            >
              {status === 'IDLE' && (
                <>
                  <Send className="w-5 h-5" />
                  Initiate Transmission
                </>
              )}
              {status === 'TRANSMITTING' && (
                <>
                  <Radio className="w-5 h-5 animate-spin" />
                  Encrypting Payload...
                </>
              )}
              {status === 'SUCCESS' && (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Signal Received
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Right: Active Nodes (Takes up 2 columns) */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <div className="lab-card-glow rounded-xl p-6 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
              <TerminalSquare className="w-5 h-5 text-lab-violet" />
              <h2 className="font-mono text-lab-violet text-sm tracking-widest uppercase">Active_Nodes</h2>
            </div>

            <div className="flex-1 flex flex-col gap-4">
              {TRANSMISSION_NODES.map((node, idx) => (
                <a 
                  key={idx}
                  href={node.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col p-4 rounded bg-[#0a0a0f] border border-white/5 hover:border-lab-violet/50 transition-colors"
                >
                  <span className="font-mono text-xs text-lab-muted uppercase tracking-wider mb-1">
                    CH_{idx + 1} // {node.platform}
                  </span>
                  <span className="font-mono text-sm text-gray-300 group-hover:text-white transition-colors">
                    {node.value}
                  </span>
                </a>
              ))}
            </div>

            {/* Radar Animation Details */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-lab-muted">
              <span>SYS_STATUS: OPTIMAL</span>
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lab-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-lab-cyan"></span>
                </span>
                LISTENING
              </span>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}