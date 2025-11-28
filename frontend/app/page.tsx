import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar";
import { ChatInterface } from "@/components/chat-interface";

function ChatLoading() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-[#ff003c] font-mono animate-pulse">Loading...</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(#ff003c 1px, transparent 1px), linear-gradient(90deg, #ff003c 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
        <Suspense fallback={<ChatLoading />}>
          <ChatInterface />
        </Suspense>
      </div>
    </div>
  );
}