import { Sidebar } from '@/components/sidebar';
import { Shield, Target, AlertTriangle, CheckCircle2, Terminal } from 'lucide-react';

export default function DocsPage() {
  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-8 py-12">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-6xl font-bold text-white mb-4 font-mono">
              <span className="text-[#ff003c] text-glow-red">[ TEAM-RED-AI ]</span>
            </h1>
            <div className="inline-flex items-center gap-2 glass-panel border border-[#ff003c]/30 corner-cut px-6 py-3 glow-red">
              <span className="inline-block w-2 h-2 bg-[#ff003c] rounded-full animate-pulse"></span>
              <p className="text-gray-300 text-base font-mono tracking-wider">
                CYBER WARFARE COMMAND CENTER
              </p>
              <span className="inline-block w-2 h-2 bg-[#ff003c] rounded-full animate-pulse"></span>
            </div>
          </div>

          {/* Purpose Section */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <Shield className="h-6 w-6 text-[#ff003c]" />
              <h2 className="text-3xl font-bold text-white font-mono">▸ MISSION DIRECTIVE</h2>
            </div>
            <div className="glass-panel border border-[#ff003c]/30 corner-cut p-7 space-y-4 glow-red">
              <p className="text-gray-300 leading-relaxed font-mono text-sm">
                TEAM-RED-AI is an AI-powered offensive security advisory system designed to guide penetration testers 
                and red team operators through reconnaissance, exploitation, privilege escalation, and post-exploitation phases.
              </p>
              <div className="border-l-2 border-[#ff003c]/50 pl-4 py-2 bg-[#ff003c]/5">
                <p className="text-gray-300 leading-relaxed font-mono text-sm">
                  <strong className="text-[#ff003c] tracking-wider">⚠ CRITICAL:</strong> This system provides <strong>GUIDANCE ONLY</strong>.
                  Operator is responsible for all command execution and must maintain proper authorization for all security assessments.
                </p>
              </div>
            </div>
          </section>

          {/* How to Use */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <Terminal className="h-6 w-6 text-[#ff003c]" />
              <h2 className="text-3xl font-bold text-white font-mono">▸ OPERATIONAL PROTOCOL</h2>
            </div>
            <div className="space-y-4">
              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 transition-all">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3 font-mono">
                  <span className="flex items-center justify-center w-8 h-8 corner-cut bg-[#ff003c] text-black text-sm font-bold glow-red-strong">01</span>
                  TARGET IDENTIFICATION
                </h3>
                <p className="text-gray-400 leading-relaxed ml-11 font-mono text-sm">
                  Provide target details: IP addresses, domain names, discovered services, or current phase status.
                  Example: "192.168.1.100 - port 8080 open" or "Web app enumeration phase"
                </p>
              </div>

              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 transition-all">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3 font-mono">
                  <span className="flex items-center justify-center w-8 h-8 corner-cut bg-[#ff003c] text-black text-sm font-bold glow-red-strong">02</span>
                  TOOL OUTPUT ANALYSIS
                </h3>
                <p className="text-gray-400 leading-relaxed ml-11 font-mono text-sm">
                  Submit scan results from nmap, gobuster, sqlmap, or other reconnaissance tools.
                  AI will analyze output and recommend next tactical steps.
                </p>
              </div>

              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 transition-all">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3 font-mono">
                  <span className="flex items-center justify-center w-8 h-8 corner-cut bg-[#ff003c] text-black text-sm font-bold glow-red-strong">03</span>
                  METHODOLOGY CONSULTATION
                </h3>
                <p className="text-gray-400 leading-relaxed ml-11 font-mono text-sm">
                  Request strategic guidance: privilege escalation paths, lateral movement techniques,
                  or Active Directory enumeration strategies.
                </p>
              </div>
            </div>
          </section>

          {/* Capabilities */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <Target className="h-6 w-6 text-[#ff003c]" />
              <h2 className="text-3xl font-bold text-white font-mono">▸ SYSTEM CAPABILITIES</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 hover:glow-red transition-all">
                <CheckCircle2 className="h-5 w-5 text-[#ff003c] mb-3" />
                <h4 className="text-base font-semibold text-white mb-2 font-mono tracking-wide">◆ RECONNAISSANCE</h4>
                <p className="text-gray-500 text-xs font-mono leading-relaxed">Network scanning, service enumeration, OSINT gathering, attack surface mapping</p>
              </div>

              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 hover:glow-red transition-all">
                <CheckCircle2 className="h-5 w-5 text-[#ff003c] mb-3" />
                <h4 className="text-base font-semibold text-white mb-2 font-mono tracking-wide">◆ EXPLOITATION</h4>
                <p className="text-gray-500 text-xs font-mono leading-relaxed">Vulnerability assessment, exploit selection, payload generation, initial access vectors</p>
              </div>

              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 hover:glow-red transition-all">
                <CheckCircle2 className="h-5 w-5 text-[#ff003c] mb-3" />
                <h4 className="text-base font-semibold text-white mb-2 font-mono tracking-wide">◆ PRIVILEGE ESCALATION</h4>
                <p className="text-gray-500 text-xs font-mono leading-relaxed">Windows/Linux escalation paths, misconfiguration exploitation, credential harvesting</p>
              </div>

              <div className="glass-panel border border-[#ff003c]/20 corner-cut p-6 hover:border-[#ff003c]/40 hover:glow-red transition-all">
                <CheckCircle2 className="h-5 w-5 text-[#ff003c] mb-3" />
                <h4 className="text-base font-semibold text-white mb-2 font-mono tracking-wide">◆ POST-EXPLOITATION</h4>
                <p className="text-gray-500 text-xs font-mono leading-relaxed">Lateral movement, persistence, data exfiltration, domain dominance, stealth operations</p>
              </div>
            </div>
          </section>

          {/* Important Warnings */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <AlertTriangle className="h-6 w-6 text-[#ff003c] animate-pulse" />
              <h2 className="text-3xl font-bold text-white font-mono">▸ OPERATIONAL WARNINGS</h2>
            </div>
            <div className="glass-panel border border-[#ff003c] corner-cut p-8 space-y-5 glow-red-strong">
              <div className="flex items-start gap-4">
                <div className="text-2xl">⚠</div>
                <div>
                  <p className="text-[#ff003c] font-semibold text-base mb-2 font-mono tracking-wider">AUTHORIZATION REQUIRED</p>
                  <p className="text-gray-300 leading-relaxed text-sm font-mono">
                    Only conduct security assessments on systems with explicit written authorization.
                    Unauthorized access is illegal and violates ethical standards.
                  </p>
                </div>
              </div>
              
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[#ff003c]/30 to-transparent"></div>
              
              <div className="flex items-start gap-4">
                <div className="text-2xl">⚠</div>
                <div>
                  <p className="text-[#ff003c] font-semibold text-base mb-2 font-mono tracking-wider">OPERATOR RESPONSIBILITY</p>
                  <p className="text-gray-300 leading-relaxed text-sm font-mono">
                    Never execute commands without understanding their function and impact.
                    This system provides guidance; operator maintains full accountability.
                  </p>
                </div>
              </div>
              
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[#ff003c]/30 to-transparent"></div>
              
              <div className="flex items-start gap-4">
                <div className="text-2xl">⚠</div>
                <div>
                  <p className="text-[#ff003c] font-semibold text-base mb-2 font-mono tracking-wider">CONTROLLED ENVIRONMENT</p>
                  <p className="text-gray-300 leading-relaxed text-sm font-mono">
                    Practice in authorized lab environments (HackTheBox, TryHackMe, CTFs) before production assessments.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Support Section */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">☕</span>
              <h2 className="text-3xl font-bold text-white font-mono">▸ SUPPORT THE PROJECT</h2>
            </div>
            <div className="glass-panel border border-[#ff003c]/30 corner-cut p-8 glow-red">
              <div className="text-center space-y-6">
                <p className="text-gray-300 leading-relaxed font-mono text-sm">
                  TEAM-RED-AI is developed and maintained by <strong className="text-[#ff003c]">RelegoAI</strong>. 
                  Your support helps us continue building cutting-edge AI security tools.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a 
                    href="https://buymeacoffee.com/relegoaio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-gradient-to-br from-[#ff003c] to-[#590015] text-white px-6 py-3 corner-cut font-mono text-sm font-bold tracking-wider hover:from-[#ff003c]/90 hover:to-[#590015]/90 transition-all glow-red-strong hover:scale-105"
                  >
                    ☕ BUY ME A COFFEE
                  </a>
                  <a 
                    href="https://linktr.ee/relegoai" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 border border-[#ff003c]/50 text-[#ff003c] px-6 py-3 corner-cut font-mono text-sm font-bold tracking-wider hover:bg-[#ff003c]/10 transition-all hover:border-[#ff003c]"
                  >
                    🔗 CONNECT WITH US
                  </a>
                </div>

                <div className="pt-4 border-t border-[#ff003c]/20">
                  <p className="text-gray-500 text-xs font-mono tracking-wider">
                    Developed by <a href="https://www.relegoai.dev" target="_blank" rel="noopener noreferrer" className="text-[#ff003c] hover:underline">RelegoAI</a> │ 
                    Building Secure AI Solutions
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-[#ff003c]/20 pt-8 mt-12">
            <p className="text-gray-600 text-center text-xs font-mono tracking-wider">
              <span className="text-[#ff003c]">[</span> BUILT WITH NEXT.JS │ FASTAPI │ OPENAI AGENTS SDK <span className="text-[#ff003c]">]</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
