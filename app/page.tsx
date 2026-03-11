// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }


'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Terminal, ChevronRight, FileDown, FlaskConical } from 'lucide-react';
import { LEAD_ENGINEER, OPERATIONAL_LOGS, SYSTEM_CAPABILITIES, SYSTEM_METRICS } from '@/constants/data';

export default function Home() {
  const [bootStage, setBootStage] = useState(0);

  // Simulate the system initialization sequence
  useEffect(() => {
    const sequence = async () => {
      await new Promise((res) => setTimeout(res, 800));
      setBootStage(1);
      await new Promise((res) => setTimeout(res, 800));
      setBootStage(2);
      await new Promise((res) => setTimeout(res, 1000));
      setBootStage(3); // Reveal the profile
    };
    sequence();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-4xl mx-auto space-y-8 px-4">
      
      {/* 1. Terminal Boot Sequence */}
      <div className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg p-4 sm:p-6 font-mono text-xs sm:text-sm text-lab-muted shadow-2xl">
        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
          <Terminal className="w-4 h-4 text-lab-cyan" />
          <span>BASH_TERMINAL // DEV_LAB_v1.0</span>
        </div>
        
        <div className="space-y-2">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            &gt; INITIALIZING DEVELOPER LABORATORY...
          </motion.div>
          
          {bootStage >= 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              &gt; LOADING ENGINEER PROFILE: {LEAD_ENGINEER.name.toUpperCase()}...
            </motion.div>
          )}
          
          {bootStage >= 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lab-cyan">
              &gt; [||||||||||||||||||||] 100% MODULES LOADED
            </motion.div>
          )}

          {bootStage >= 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400">
              &gt; SYSTEM READY. AWAITING COMMAND.
            </motion.div>
          )}
        </div>
      </div>

      {/* 2. Main Profile Card (Reveals after boot sequence) */}
      <AnimatePresence>
        {bootStage >= 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full lab-card-glow rounded-xl p-1" // Uses the custom glow class from globals.css
          >
            <div className="bg-lab-panel rounded-lg p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
              
              {/* Avatar Section */}
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-full border-2 border-lab-cyan/30 p-1 overflow-hidden">
                <div className="absolute inset-0 border-t-2 border-lab-cyan rounded-full animate-spin shadow-[0_0_15px_rgba(0,245,255,0.5)]" style={{ animationDuration: '3s' }} />
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a0a0f]">
                  {/* Ensure you have a picture at /vikas.webp in your public folder */}
                  <Image 
                    src={LEAD_ENGINEER.avatars[0]} 
                    alt={LEAD_ENGINEER.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Data Section */}
              <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {LEAD_ENGINEER.name}
                  </h1>
                  <p className="text-lab-cyan font-mono mt-2 text-sm">
                    // {LEAD_ENGINEER.titles.join(' | ')}
                  </p>
                </div>

                <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {LEAD_ENGINEER.biography[1]}
                </p>

                {/* System Metrics Grid */}
                <div className="grid grid-cols-3 gap-4 w-full pt-4 border-t border-white/10">
                  {SYSTEM_METRICS.map((metric, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-2xl font-bold text-white font-mono">{metric.value}</span>
                      <span className="text-[10px] sm:text-xs text-lab-muted uppercase tracking-wider">{metric.label}</span>
                    </div>
                  ))}
                </div>

                {/* Call to Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-2 w-full justify-center md:justify-start">
                  <Link href="/experiments" className="flex items-center gap-2 bg-lab-cyan/10 hover:bg-lab-cyan/20 text-lab-cyan border border-lab-cyan/50 px-6 py-2.5 rounded-md transition-all font-mono text-sm uppercase tracking-wide group">
                    <FlaskConical className="w-4 h-4 group-hover:animate-pulse" />
                    Enter Laboratory
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a href={LEAD_ENGINEER.resumeUrl} download className="flex items-center gap-2 bg-transparent hover:bg-white/5 text-gray-300 border border-white/20 px-6 py-2.5 rounded-md transition-all font-mono text-sm uppercase tracking-wide group">
                    <FileDown className="w-4 h-4" />
                    Download Protocol
                  </a>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Operational History (Experience & Education Timeline) */}
      <AnimatePresence>
        {bootStage >= 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="w-full mt-12"
          >
            <div className="flex items-center gap-3 text-lab-cyan mb-8 border-b border-white/10 pb-4">
              <Terminal className="w-5 h-5" />
              <h2 className="text-2xl font-bold text-white tracking-tight uppercase">Operational_History</h2>
            </div>

            <div className="relative border-l border-white/10 ml-3 sm:ml-4 space-y-12 pb-8">
              {OPERATIONAL_LOGS.map((log, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + (idx * 0.1) }}
                  className="relative pl-8 sm:pl-10 group"
                >
                  {/* Glowing Node on the Timeline */}
                  <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 bg-[#0a0a0f] transition-all duration-300
                    ${log.type === 'Education' ? 'border-lab-violet group-hover:shadow-[0_0_10px_rgba(124,58,237,0.8)] group-hover:bg-lab-violet' 
                                               : 'border-lab-cyan group-hover:shadow-[0_0_10px_rgba(0,245,255,0.8)] group-hover:bg-lab-cyan'}`} 
                  />
                  
                  {/* Timeline Content Card */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
                    <h3 className="text-xl font-bold text-white tracking-wide">{log.role}</h3>
                    <span className="font-mono text-xs text-lab-muted bg-white/5 px-2 py-1 rounded">
                      {log.period}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 font-mono text-sm text-gray-400 mb-3 uppercase tracking-wider">
                    <span className={log.type === 'Education' ? 'text-lab-violet' : 'text-lab-cyan'}>
                      {log.organization}
                    </span>
                    <span className="text-white/20">|</span>
                    <span className="text-[10px] text-lab-muted">{log.type}</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed max-w-3xl">
                    {log.log}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. System Capabilities (Services) */}
      <AnimatePresence>
        {bootStage >= 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
            className="w-full mt-12 pb-12"
          >
            <div className="flex items-center gap-3 text-lab-cyan mb-6 border-b border-white/10 pb-4">
              <Terminal className="w-5 h-5" />
              <h2 className="text-2xl font-bold text-white tracking-tight uppercase">System_Capabilities</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Note: Ensure SYSTEM_CAPABILITIES is imported from @/constants/data */}
              {/* @ts-ignore - Assuming SYSTEM_CAPABILITIES is imported */}
              {SYSTEM_CAPABILITIES?.map((service, idx) => (
                <div key={idx} className="lab-card-glow rounded-xl p-6 border-l-4 border-l-lab-cyan bg-[#0a0a0f]">
                  <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.capabilities.map((cap, capIdx) => (
                      <li key={capIdx} className="flex items-center gap-2 text-sm text-gray-300 font-mono">
                        <span className="w-1.5 h-1.5 bg-lab-cyan rounded-full shadow-[0_0_8px_rgba(0,245,255,0.8)]" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
