import React from 'react';
import { FlaskConical, Terminal } from 'lucide-react';

const LabStatusBar = () => {
  return (
    <header className="w-full h-12 bg-lab-panel border-b border-white/10 flex items-center justify-between px-4 sm:px-6 font-mono text-xs sm:text-sm z-50 shrink-0">
      
      {/* Left: System Versioning */}
      <div className="flex items-center gap-2 text-lab-muted">
        <FlaskConical className="w-4 h-4 text-lab-cyan" />
        <span className="hidden sm:inline tracking-wider">DEV_LABORATORY_v1.0</span>
        <span className="sm:hidden tracking-wider">DEV_LAB</span>
      </div>

      {/* Middle: Engineer Identity & Metrics (Hidden on mobile for clean UX) */}
      <div className="hidden md:flex items-center gap-8 text-gray-300">
        <div className="flex items-center gap-2">
          <span className="text-lab-muted">LEAD_ENGINEER:</span>
          <span className="text-white font-medium">Vikas Pawar</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lab-muted">ACTIVE_EXPERIMENTS:</span>
          {/* Cyan accent to draw the eye to your output */}
          <span className="text-lab-cyan font-semibold">12+</span> 
        </div>
      </div>

      {/* Right: Active System Status */}
      <div className="flex items-center">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.1)]">
          {/* Tailwind's built-in ping animation for the glowing dot */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-green-400 tracking-widest font-semibold text-[10px] sm:text-xs">
            ONLINE
          </span>
        </div>
      </div>

    </header>
  );
};

export default LabStatusBar;