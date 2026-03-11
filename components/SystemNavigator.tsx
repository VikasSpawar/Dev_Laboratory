'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronsDown, ChevronsUp } from 'lucide-react';

const ROUTE_SEQUENCE = [
  { path: '/', name: 'Initialization' },
  { path: '/experiments', name: 'Experiments' },
  { path: '/equipment', name: 'Equipment' },
  { path: '/dashboard', name: 'Telemetry' },
  { path: '/research', name: 'Archives' },
  { path: '/contact', name: 'Uplink' }
];

export default function SystemNavigator() {
  const pathname = usePathname();
  const router = useRouter();
  
  const [showNext, setShowNext] = useState(false);
  const [showPrev, setShowPrev] = useState(false);
  
  const [scrollAttempts, setScrollAttempts] = useState(0);
  const [activeDirection, setActiveDirection] = useState<'UP' | 'DOWN' | null>(null);
  
  const lastScrollTime = useRef<number>(0);
  const resetTimeout = useRef<NodeJS.Timeout | null>(null);

  // Map the current position in the system
  const currentIndex = ROUTE_SEQUENCE.findIndex(r => r.path === pathname);
  const nextRoute = currentIndex !== -1 && currentIndex < ROUTE_SEQUENCE.length - 1 ? ROUTE_SEQUENCE[currentIndex + 1] : null;
  const prevRoute = currentIndex > 0 ? ROUTE_SEQUENCE[currentIndex - 1] : null;

  // 1. The pure event listener (Updates state only, no side-effects)
  useEffect(() => {
    const viewport = document.getElementById('lab-viewport');
    if (!viewport) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const isBottom = scrollHeight - scrollTop - clientHeight < 50;
      const isTop = scrollTop < 50;

      setShowNext(isBottom && nextRoute !== null);
      setShowPrev(isTop && prevRoute !== null);
    };

    const handleWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const isBottom = scrollHeight - scrollTop - clientHeight < 50;
      const isTop = scrollTop <= 0;

      const now = Date.now();
      
      // 400ms cooldown prevents massive trackpad event spam
      if (now - lastScrollTime.current > 400) {
        
        // SCROLLING DOWN
        if (isBottom && e.deltaY > 0 && nextRoute) {
          lastScrollTime.current = now;
          setActiveDirection('DOWN');
          setScrollAttempts(prev => prev + 1);
          resetTimer();
        } 
        // SCROLLING UP
        else if (isTop && e.deltaY < 0 && prevRoute) {
          lastScrollTime.current = now;
          setActiveDirection('UP');
          setScrollAttempts(prev => prev + 1);
          resetTimer();
        }
      }
    };

    const resetTimer = () => {
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
      resetTimeout.current = setTimeout(() => {
        setScrollAttempts(0);
        setActiveDirection(null);
      }, 2000);
    };

    viewport.addEventListener('scroll', handleScroll);
    viewport.addEventListener('wheel', handleWheel);
    handleScroll(); // Initial check

    return () => {
      viewport.removeEventListener('scroll', handleScroll);
      viewport.removeEventListener('wheel', handleWheel);
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
    };
  }, [pathname, nextRoute, prevRoute]);

  // 2. The Side-Effect Handler (Executes the jump safely)
  useEffect(() => {
    if (scrollAttempts >= 2) {
      if (activeDirection === 'DOWN' && nextRoute) {
        router.push(nextRoute.path);
      } else if (activeDirection === 'UP' && prevRoute) {
        router.push(prevRoute.path);
      }
      // Reset immediately after triggering route change
      setScrollAttempts(0);
      setActiveDirection(null);
    }
  }, [scrollAttempts, activeDirection, nextRoute, prevRoute, router]);

  // Reset visual states cleanly on route change
  useEffect(() => {
    setShowNext(false);
    setShowPrev(false);
    setScrollAttempts(0);
    setActiveDirection(null);
  }, [pathname]);

  return (
    <>
      {/* PREVIOUS COMPONENT (TOP) */}
      <AnimatePresence>
        {showPrev && prevRoute && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 right-8 z-50 flex flex-col items-end gap-2"
          >
            <motion.div className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded border backdrop-blur-md shadow-lg transition-colors
              ${scrollAttempts === 1 && activeDirection === 'UP' ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50' : 'bg-[#0a0a0f]/90 text-lab-violet border-lab-violet/30'}`}>
              {scrollAttempts === 1 && activeDirection === 'UP' ? '> SCROLL UP AGAIN' : `> PREV: ${prevRoute.name}`}
            </motion.div>
            <button
              onClick={() => router.push(prevRoute.path)}
              className={`p-3 rounded-full border transition-all duration-300 group
                ${scrollAttempts === 1 && activeDirection === 'UP' ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10 shadow-[0_0_20px_rgba(234,179,8,0.3)]' : 'border-lab-violet text-lab-violet bg-lab-panel hover:bg-lab-violet hover:text-black shadow-[0_0_15px_rgba(124,58,237,0.15)] hover:shadow-[0_0_25px_rgba(124,58,237,0.4)]'}`}
            >
              <ChevronsUp className={`w-6 h-6 ${scrollAttempts === 0 ? 'animate-bounce' : ''}`} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NEXT COMPONENT (BOTTOM) */}
      <AnimatePresence>
        {showNext && nextRoute && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-2"
          >
            <motion.div className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded border backdrop-blur-md shadow-lg transition-colors
              ${scrollAttempts === 1 && activeDirection === 'DOWN' ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50' : 'bg-[#0a0a0f]/90 text-lab-cyan border-lab-cyan/30'}`}>
              {scrollAttempts === 1 && activeDirection === 'DOWN' ? '> SCROLL DOWN AGAIN' : `> NEXT: ${nextRoute.name}`}
            </motion.div>
            <button
              onClick={() => router.push(nextRoute.path)}
              className={`p-3 rounded-full border transition-all duration-300 group
                ${scrollAttempts === 1 && activeDirection === 'DOWN' ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10 shadow-[0_0_20px_rgba(234,179,8,0.3)]' : 'border-lab-cyan text-lab-cyan bg-lab-panel hover:bg-lab-cyan hover:text-black shadow-[0_0_15px_rgba(0,245,255,0.15)] hover:shadow-[0_0_25px_rgba(0,245,255,0.4)]'}`}
            >
              <ChevronsDown className={`w-6 h-6 ${scrollAttempts === 0 ? 'animate-bounce' : ''}`} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}