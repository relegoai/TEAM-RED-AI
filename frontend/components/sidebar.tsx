'use client';

import { useRouter } from 'next/navigation';
import {
  Plus,
  MessageSquare,
  BookOpen,
} from "lucide-react";

export function Sidebar() {
  const router = useRouter();

  const handleNewConversation = () => {
    // Add a timestamp to force URL change and trigger useEffect in ChatInterface
    router.push(`/?new=${Date.now()}`);
  };

  const handlePastConversations = () => {
    router.push('/conversations'); // Navigate to conversations page
  };

  const handleDocumentation = () => {
    router.push('/docs'); // Navigate to documentation page
  };

  return (
    <aside className="flex flex-col items-center glass-panel border-r border-laser-red/30 py-8 px-4 h-screen w-[88px] relative overflow-hidden">
      {/* Vertical red line accent */}
      <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-laser-red to-transparent opacity-50"></div>
      
      {/* Main navigation - at top */}
      <div className="flex flex-col items-center gap-5">
        <button 
          className="flex items-center justify-center bg-gradient-to-br from-laser-red to-dark-crimson text-white rounded-full shadow-xl glow-red-strong h-14 w-14 hover:scale-110 transition-all duration-300 hover:from-laser-red/90 hover:to-dark-crimson/90"
          onClick={handleNewConversation}
          title="[NEW] Initialize Operation"
        >
          <Plus className="h-7 w-7" strokeWidth={2.5} />
        </button>
        
        <button 
          className="flex items-center justify-center rounded-full h-12 w-12 border border-laser-red/30 hover:border-laser-red/60 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-laser-red/10"
          onClick={handlePastConversations}
          title="[ARCHIVE] Past Operations"
        >
          <MessageSquare className="h-5 w-5 text-laser-red" strokeWidth={2} />
        </button>
        
        <button 
          className="flex items-center justify-center rounded-full h-12 w-12 border border-laser-red/30 hover:border-laser-red/60 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-laser-red/10"
          onClick={handleDocumentation}
          title="[DOCS] System Manual"
        >
          <BookOpen className="h-5 w-5 text-laser-red" strokeWidth={2} />
        </button>
      </div>
      
      {/* Spacer to push profile to bottom */}
      <div className="flex-1"></div>
      
      {/* Bottom profile section */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-10 h-[1px] bg-gradient-to-r from-transparent via-laser-red/40 to-transparent mb-2"></div>
        <button 
          className="flex items-center justify-center h-11 w-11 rounded-full bg-gradient-to-br from-laser-red to-dark-crimson text-white font-bold font-mono text-base hover:from-laser-red/90 hover:to-dark-crimson/90 transition-all duration-300 shadow-xl glow-red border border-laser-red/50 hover:scale-110"
          onClick={() => console.log('Profile')}
          title="Red Team Operator"
        >
          R
        </button>
        <div className="text-[9px] text-laser-red/40 font-mono tracking-widest font-semibold">OPS</div>
      </div>
    </aside>
  );
}