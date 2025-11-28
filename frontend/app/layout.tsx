import type { Metadata } from "next";
import { Rajdhani, Share_Tech_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import {cn } from "@/lib/utils";

const rajdhani = Rajdhani({ 
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani"
});

const shareTech = Share_Tech_Mono({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share-tech"
});

const orbitron = Orbitron({ 
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-orbitron"
});

export const metadata:Metadata={
  title:"TEAM-RED-AI | Red Team Operations Terminal",
  description: "Cyber Warfare Command Center - AI-Powered Penetration Testing Guidance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children:React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(
        "min-h-screen bg-black antialiased relative overflow-hidden",
        rajdhani.variable,
        shareTech.variable,
        orbitron.variable
      )}>
        {/* Animated hex grid background */}
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
          style={{
            backgroundImage: `
              linear-gradient(30deg, #ff003c 12%, transparent 12.5%, transparent 87%, #ff003c 87.5%, #ff003c),
              linear-gradient(150deg, #ff003c 12%, transparent 12.5%, transparent 87%, #ff003c 87.5%, #ff003c),
              linear-gradient(30deg, #ff003c 12%, transparent 12.5%, transparent 87%, #ff003c 87.5%, #ff003c),
              linear-gradient(150deg, #ff003c 12%, transparent 12.5%, transparent 87%, #ff003c 87.5%, #ff003c),
              linear-gradient(60deg, #590015 25%, transparent 25.5%, transparent 75%, #590015 75%, #590015),
              linear-gradient(60deg, #590015 25%, transparent 25.5%, transparent 75%, #590015 75%, #590015)
            `,
            backgroundSize: '80px 140px',
            backgroundPosition: '0 0, 0 0, 40px 70px, 40px 70px, 0 0, 40px 70px'
          }}
        />
        
        {/* Scanline overlay */}
        <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(255, 0, 60, 0.1) 0px, transparent 1px, transparent 2px, rgba(255, 0, 60, 0.1) 3px)',
            animation: 'scanline 8s linear infinite'
          }}
        />
        
        {/* Red vignette glow */}
        <div className="fixed inset-0 pointer-events-none z-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(255, 0, 60, 0.05) 100%)'
          }}
        />
        
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  )
}