'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  LayoutDashboard, 
  GitCommit, 
  Terminal, 
  Cpu, 
  Activity,
  FolderGit2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { SYSTEM_METRICS, EXPERIMENTS } from '@/constants/data';

// --- MOCK TELEMETRY DATA ---
// In a real app, you could fetch this from the GitHub API
const activityData = [
  { month: 'Oct', commits: 45, experiments: 2 },
  { month: 'Nov', commits: 82, experiments: 4 },
  { month: 'Dec', commits: 104, experiments: 5 },
  { month: 'Jan', commits: 145, experiments: 8 },
  { month: 'Feb', commits: 190, experiments: 10 },
  { month: 'Mar', commits: 210, experiments: 12 },
];

const recentLogs = [
  { time: '10:42 AM', action: 'Deployed Audiotex real-time socket connection', status: 'SUCCESS' },
  { time: '09:15 AM', action: 'Optimized Storeasy Next.js SSR routing', status: 'WARNING' },
  { time: 'Yesterday', action: 'Pushed UI updates to Pro_Tasker repository', status: 'SUCCESS' },
  { time: 'Yesterday', action: 'Initialized Developer Laboratory repository', status: 'SUCCESS' },
  { time: 'Mar 08', action: 'System reboot & package dependency update', status: 'INFO' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

// Custom Tooltip for the Rechart to match the Lab theme
const LabTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0a0a0f] border border-lab-cyan/30 p-3 rounded shadow-[0_0_15px_rgba(0,245,255,0.1)] font-mono text-xs">
        <p className="text-lab-muted mb-2 border-b border-white/10 pb-1">{label} // TELEMETRY</p>
        <p className="text-lab-cyan">Commits: {payload[0].value}</p>
        <p className="text-lab-violet">Experiments: {payload[1].value}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      
      {/* Header Section */}
      <div className="mb-10 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3 text-lab-cyan mb-2">
          <LayoutDashboard className="w-6 h-6 animate-pulse-slow" />
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">System Telemetry</h1>
        </div>
        <p className="text-lab-muted font-mono text-sm">
          &gt; MONITORING ENGINEER OUTPUT & REPOSITORY METRICS...
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <motion.div variants={itemVariants} className="lab-card-glow rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-lab-muted font-mono text-xs uppercase mb-1">Total_Commits</p>
              <h3 className="text-2xl font-bold text-white font-mono">900+</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-lab-cyan/10 flex items-center justify-center border border-lab-cyan/30">
              <GitCommit className="w-5 h-5 text-lab-cyan" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lab-card-glow rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-lab-muted font-mono text-xs uppercase mb-1">Active_Projects</p>
              <h3 className="text-2xl font-bold text-white font-mono">{EXPERIMENTS.length}</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-lab-violet/10 flex items-center justify-center border border-lab-violet/30">
              <FolderGit2 className="w-5 h-5 text-lab-violet" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lab-card-glow rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-lab-muted font-mono text-xs uppercase mb-1">Tech_Mastered</p>
              <h3 className="text-2xl font-bold text-white font-mono">{SYSTEM_METRICS[2].value}</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30">
              <Cpu className="w-5 h-5 text-green-400" />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lab-card-glow rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-lab-muted font-mono text-xs uppercase mb-1">System_Uptime</p>
              <h3 className="text-2xl font-bold text-white font-mono">99.9%</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/30">
              <Activity className="w-5 h-5 text-yellow-500" />
            </div>
          </motion.div>

        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left: The Activity Chart (Takes up 2 columns) */}
          <motion.div variants={itemVariants} className="lg:col-span-2 lab-card-glow rounded-xl p-6 flex flex-col h-[400px]">
            <div className="flex items-center gap-2 mb-6 text-lab-cyan">
              <Activity className="w-5 h-5" />
              <h2 className="font-mono text-sm tracking-widest uppercase">Development_Velocity</h2>
            </div>
            
            <div className="flex-1 w-full relative">
              {/* Fallback Grid lines for the lab aesthetic */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
              
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip content={<LabTooltip />} />
                  <Area type="monotone" dataKey="commits" stroke="#00F5FF" strokeWidth={2} fillOpacity={1} fill="url(#colorCommits)" />
                  <Area type="monotone" dataKey="experiments" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#colorExps)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Right: Terminal Activity Log (Takes up 1 column) */}
          <motion.div variants={itemVariants} className="lab-card-glow rounded-xl p-6 flex flex-col h-[400px]">
            <div className="flex items-center gap-2 mb-6 text-lab-violet">
              <Terminal className="w-5 h-5" />
              <h2 className="font-mono text-sm tracking-widest uppercase">System_Logs</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
              {recentLogs.map((log, idx) => (
                <div key={idx} className="flex flex-col gap-1 border-b border-white/5 pb-3 last:border-0">
                  <div className="flex justify-between items-center font-mono text-[10px]">
                    <span className="text-lab-muted">{log.time}</span>
                    <span className={`${
                      log.status === 'SUCCESS' ? 'text-green-400' : 
                      log.status === 'WARNING' ? 'text-yellow-500' : 'text-lab-cyan'
                    }`}>
                      [{log.status}]
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 font-mono leading-tight">
                    &gt; {log.action}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}