'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  FlaskConical, 
  Dna, 
  LayoutDashboard, 
  BookOpen, 
  Radio 
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Laboratory', href: '/', icon: Home },
  { name: 'Experiments', href: '/experiments', icon: FlaskConical },
  { name: 'Equipment', href: '/equipment', icon: Dna },
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Research Notes', href: '/research', icon: BookOpen },
  { name: 'Contact', href: '/contact', icon: Radio },
];

const LabSidebar = () => {
  const pathname = usePathname();

  // Find the exact index of the active route for the math calculation
  const activeIndex = navItems.findIndex(item => pathname === item.href);

  return (
    <aside className="hidden md:flex flex-col w-64 bg-lab-bg border-r border-white/10 h-full shrink-0 relative z-40 font-mono">
      <div className="flex-1 overflow-y-auto pt-8">
        
        {/* Navigation Container */}
        {/* We use px-4 and gap-2 (0.5rem) to set up our mathematical grid */}
        <nav className="flex flex-col gap-2 relative px-4">
          
          {/* THE SLIDING LAB PANEL BACKGROUND */}
          {/* This uses your custom spring easing and the Lab theme colors */}
          {activeIndex !== -1 && (
            <div 
              className="absolute left-4 right-4 h-14 bg-lab-panel border border-lab-cyan/30 rounded-md shadow-[0_0_15px_rgba(0,245,255,0.1)] z-0 overflow-hidden"
              style={{
                // Item Height (h-14 = 3.5rem) + Gap (gap-2 = 0.5rem) = 4rem total offset
                top: `${activeIndex * 4}rem`,
                // Your custom linear easing string
                transition: 'all 500ms linear(0, 0.402 7.4%, 0.711 15.3%, 0.929 23.7%, 1.008 28.2%, 1.067 33%, 1.099 36.9%, 1.12 41%, 1.13 45.4%, 1.13 50.1%, 1.111 58.5%, 1.019 83.2%, 1.004 91.3%, 1)'
              }}
            >
               {/* The glowing left indicator line is now attached to the sliding box */}
               <div className="absolute left-0 top-0 w-1 h-full bg-lab-cyan shadow-[0_0_10px_rgba(0,245,255,0.8)]" />
            </div>
          )}

          {/* The Links */}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link 
                key={item.name} 
                href={item.href}
                // We enforce h-14 (3.5rem) to perfectly match the background slider math
                className={cn(
                  "relative z-10 flex flex-col justify-center px-3 h-14 rounded-md transition-colors duration-300 group",
                  isActive 
                    ? "text-lab-cyan" 
                    : "text-lab-muted hover:text-white"
                )}
              >
                {/* Primary Icon and Text */}
                <div className="flex items-center gap-3">
                  <Icon className={cn(
                    "w-4 h-4 transition-colors duration-300", 
                    isActive ? "text-lab-cyan" : "group-hover:text-white"
                  )} />
                  <span className="tracking-wide text-sm">{item.name}</span>
                </div>

                {/* Sub-text: Only visible on hover or when active */}
                <div className="absolute bottom-1.5 left-10 overflow-hidden text-[9px] uppercase tracking-widest text-lab-cyan/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {isActive ? '> SYSTEM_ACTIVE' : '> Scanning...'}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Terminal Output */}
      <div className="p-4 border-t border-white/10 text-[10px] text-lab-muted/40 font-mono uppercase leading-tight shrink-0">
        <p>&gt; UPLINK_ESTABLISHED</p>
        <p>&gt; SECURE_CONNECTION</p>
      </div>
    </aside>
  );
};

export default LabSidebar;