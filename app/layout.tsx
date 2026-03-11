

import { JetBrains_Mono, Inter } from 'next/font/google';
import "./globals.css";
import LabSidebar from "@/components/LabSidebar";
import LabStatusBar from "@/components/LabStatusBar";
import SystemNavigator from "@/components/SystemNavigator"; // 1. Import the new component

const jbMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jbMono.variable} ${inter.variable}`}>
      <body className="bg-lab-bg text-gray-200 font-sans overflow-hidden h-screen flex flex-col">
        {/* Top Status Bar */}
        <LabStatusBar />

        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar Control Panel */}
          <LabSidebar />

          {/* Main Experiment Viewport */}
          {/* 2. ADD id="lab-viewport" to the main tag below */}
          <main id="lab-viewport" className="flex-1 p-6 overflow-y-auto custom-scrollbar border-l border-white/5 relative scroll-smooth">
            {children}
            
            {/* 3. Drop the Navigator at the bottom of the main content area */}
            <SystemNavigator />
          </main>
        </div>
      </body>
    </html>
  );
}