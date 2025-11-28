'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowUp,
  Loader2,
  AlertCircle,
  Paperclip,
  X,
  Copy,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { apiClient } from '@/lib/api-client';
import type { ChatMessage } from '@/types/chat';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Custom code block with copy button
function CodeBlock({ language, children }: { language: string; children: string }) {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-3">
      <div className="flex items-center justify-between bg-[#1a1a1a] border border-[#ff003c]/20 rounded-t px-3 py-1.5">
        <span className="text-[10px] font-mono text-[#ff003c]/70 uppercase tracking-wider">{language || 'code'}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500 hover:text-[#ff003c] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language || 'bash'}
        style={oneDark}
        customStyle={{
          margin: 0,
          borderRadius: '0 0 4px 4px',
          border: '1px solid rgba(255, 0, 60, 0.2)',
          borderTop: 'none',
          fontSize: '13px',
          background: '#0d0d0d',
        }}
        codeTagProps={{
          style: {
            fontFamily: 'JetBrains Mono, monospace',
          }
        }}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}

// Markdown renderer component
function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Code blocks with syntax highlighting
        code({ node, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');
          const isInline = !match && !String(children).includes('\n');
          
          if (isInline) {
            return (
              <code className="bg-[#1a1a1a] text-[#ff6b6b] px-1.5 py-0.5 rounded text-[13px] font-mono border border-[#ff003c]/20" {...props}>
                {children}
              </code>
            );
          }
          
          return (
            <CodeBlock language={match?.[1] || 'bash'}>
              {String(children).replace(/\n$/, '')}
            </CodeBlock>
          );
        },
        // Headings
        h1: ({ children }) => <h1 className="text-xl font-bold text-white mt-4 mb-2 border-b border-[#ff003c]/30 pb-2">{children}</h1>,
        h2: ({ children }) => <h2 className="text-lg font-bold text-[#ff003c] mt-4 mb-2">{children}</h2>,
        h3: ({ children }) => <h3 className="text-base font-bold text-[#ff6b6b] mt-3 mb-1">{children}</h3>,
        // Lists
        ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-2 ml-2">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 my-2 ml-2">{children}</ol>,
        li: ({ children }) => <li className="text-[#dadada]">{children}</li>,
        // Paragraphs
        p: ({ children }) => <p className="my-2 leading-relaxed">{children}</p>,
        // Links
        a: ({ href, children }) => (
          <a href={href} className="text-[#ff6b6b] hover:text-[#ff003c] underline" target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        ),
        // Bold/Strong
        strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
        // Blockquotes
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-[#ff003c] pl-4 my-2 text-gray-400 italic">
            {children}
          </blockquote>
        ),
        // Tables
        table: ({ children }) => (
          <div className="overflow-x-auto my-3">
            <table className="min-w-full border border-[#ff003c]/30 text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => <th className="bg-[#1a1a1a] border border-[#ff003c]/30 px-3 py-2 text-left text-[#ff003c] font-mono">{children}</th>,
        td: ({ children }) => <td className="border border-[#ff003c]/20 px-3 py-2">{children}</td>,
        // Horizontal rule
        hr: () => <hr className="border-[#ff003c]/30 my-4" />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

// Map backend agent names to user-friendly display names
const AGENT_DISPLAY_NAMES: Record<string, string> = {
  'TriageAgent': 'TEAM-RED',
  'Triage': 'TEAM-RED',
  'Red Team Triage Agent': 'TEAM-RED',
  'EnumerationAgent': 'RECON',
  'Enumeration': 'RECON',
  'Enumeration Specialist': 'RECON',
  'ExploitationAgent': 'EXPLOIT',
  'Exploitation': 'EXPLOIT',
  'Exploitation Specialist': 'EXPLOIT',
  'PrivilegeEscalationAgent': 'PRIVESC',
  'PrivilegeEscalation': 'PRIVESC',
  'Privilege Escalation Specialist': 'PRIVESC',
  'PostExploitationAgent': 'POST-EX',
  'PostExploitation': 'POST-EX',
  'Post-Exploitation Specialist': 'POST-EX',
  'Vision Analyst': 'VISION',
  'VisionAgent': 'VISION',
  'TEAM-RED (Vision)': 'VISION',
};

function getAgentDisplayName(agentName: string): string {
  // Check exact match first
  if (AGENT_DISPLAY_NAMES[agentName]) {
    return AGENT_DISPLAY_NAMES[agentName];
  }
  // Check if any key is contained in the agent name
  for (const [key, value] of Object.entries(AGENT_DISPLAY_NAMES)) {
    if (agentName.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  // Fallback: clean up the name
  return agentName.replace('Agent', '').toUpperCase();
}

// Helper to convert file to base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Image preview type
interface ImagePreview {
  file: File;
  preview: string;
}

export function ChatInterface() {
  const searchParams = useSearchParams();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [attachedImages, setAttachedImages] = useState<ImagePreview[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load conversation from URL parameter or reset for new conversation
  useEffect(() => {
    const urlConversationId = searchParams.get('conversation');
    const isNewConversation = searchParams.get('new');
    
    if (urlConversationId && urlConversationId !== conversationId) {
      // Load existing conversation from URL
      loadConversation(urlConversationId);
    } else if (isNewConversation) {
      // Only reset if explicitly requesting a new conversation
      setMessages([]);
      setConversationId(null);
      setError(null);
    }
    // Don't reset if we already have an active conversation without URL param
    // This prevents losing state during URL updates
  }, [searchParams]);

  // Load existing conversation history
  const loadConversation = async (convId: string) => {
    setIsLoadingHistory(true);
    setError(null);
    try {
      const conversation = await apiClient.getConversation(convId);
      setConversationId(convId);
      setMessages(conversation.messages || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load conversation');
      console.error('Error loading conversation:', err);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if ((!message.trim() && attachedImages.length === 0) || isLoading) return;

    const userMessage = message.trim();
    setMessage('');
    setError(null);

    // Prepare images as base64
    const imageData: Array<{ base64: string; mimeType: string }> = [];
    for (const img of attachedImages) {
      const base64 = await fileToBase64(img.file);
      imageData.push({ base64, mimeType: img.file.type });
    }

    // Add user message to UI immediately (with image previews)
    const newUserMessage: ChatMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toISOString(),
      images: attachedImages.map(img => img.preview), // Store previews for display
    };
    setMessages(prev => [...prev, newUserMessage]);

    // Clear attached images after sending
    setAttachedImages([]);

    // Send to backend
    setIsLoading(true);
    try {
      const response = await apiClient.sendMessage(
        userMessage || 'Please analyze this image and provide guidance.',
        conversationId || undefined,
        imageData.length > 0 ? imageData : undefined
      );
      
      // Update conversation ID if this is the first message
      if (!conversationId) {
        setConversationId(response.conversation_id);
        // Update URL to preserve conversation on refresh
        window.history.replaceState({}, '', `/?conversation=${response.conversation_id}`);
      }

      // Add assistant response to UI
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.message,
        timestamp: response.timestamp,
        agent: response.agent_name,
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const removeImage = (index: number) => {
    setAttachedImages(prev => {
      // Revoke the object URL to prevent memory leaks
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  // Handle image paste from clipboard
  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    const imageItems = Array.from(items).filter(item => item.type.startsWith('image/'));
    
    if (imageItems.length > 0) {
      e.preventDefault(); // Prevent default paste behavior for images
      
      imageItems.forEach(item => {
        const file = item.getAsFile();
        if (file) {
          const preview = URL.createObjectURL(file);
          setAttachedImages(prev => [...prev, { file, preview }]);
        }
      });
    }
  };

  // Handle file/image drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const preview = URL.createObjectURL(file);
        setAttachedImages(prev => [...prev, { file, preview }]);
      } else {
        setAttachedFiles(prev => [...prev, file]);
      }
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Update file select to handle images separately
  const handleFileSelectUpdated = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      files.forEach(file => {
        if (file.type.startsWith('image/')) {
          const preview = URL.createObjectURL(file);
          setAttachedImages(prev => [...prev, { file, preview }]);
        } else {
          setAttachedFiles(prev => [...prev, file]);
        }
      });
    }
  };

  return (
    <main className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Messages area - scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col min-h-full">
          {/* Spacer to push content to center when empty */}
          <div className="flex-1"></div>
          
          <div className="max-w-3xl mx-auto px-6 w-full">
          {isLoadingHistory ? (
            // Loading conversation history
            <div className="flex flex-col items-center text-center justify-center py-12">
              <div className="glass-panel border border-[#ff003c]/30 corner-cut px-8 py-6 glow-red">
                <div className="flex items-center gap-4">
                  <Loader2 className="h-6 w-6 animate-spin text-[#ff003c]" />
                  <div className="text-left">
                    <p className="text-[#ff003c] font-mono text-sm font-bold tracking-wider">LOADING OPERATION LOG...</p>
                    <p className="text-gray-500 font-mono text-xs mt-1">Retrieving conversation history</p>
                  </div>
                </div>
              </div>
            </div>
          ) : messages.length === 0 ? (
            // Centered greeting when no messages
            <div className="flex flex-col items-center text-center justify-center py-12">
              <div className="mb-8 relative">
                <div className="text-7xl font-header font-black text-white mb-1 text-glow-red">
                  <span className="text-[#ff003c]">[&nbsp;TEAM-RED-AI&nbsp;]</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-[#ff003c] text-sm tracking-[0.3em] font-bold font-mono">
                  <span className="inline-block w-2 h-2 bg-[#ff003c] rounded-full animate-pulse"></span>
                  SYSTEM ONLINE
                  <span className="inline-block w-2 h-2 bg-[#ff003c] rounded-full animate-pulse"></span>
                </div>
              </div>
              <div className="glass-panel border border-[#ff003c]/30 corner-cut px-8 py-6 max-w-2xl glow-red relative">
                <p className="text-[#e0e0e0] text-base mb-3 font-body font-semibold">∎ RED TEAM OPERATIONS TERMINAL</p>
                <p className="text-[#b0b0b0] text-sm font-body leading-relaxed">AI-Powered Cyber Warfare Guidance System<br/>Ready to assist with penetration testing operations</p>
              </div>
              <div className="mt-6 text-gray-500 text-xs font-mono">
                <span className="text-[#ff003c]">&gt;_</span> Awaiting operator input...
              </div>
            </div>
          ) : (
            // Message history
            <div className="space-y-6 py-4">
              {messages.map((msg, index) => (
                <div key={index} className="w-full">
                  <div
                    className={`corner-cut px-6 py-4 relative ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-[#ff003c]/15 to-[#590015]/15 border border-[#ff003c]/60 text-[#e0e0e0] ml-auto max-w-[85%] glow-red font-body'
                        : 'glass-dark border border-[#ff003c]/30 text-[#dadada] max-w-full backdrop-blur-md font-body hud-corners'
                    }`}
                  >
                    {msg.role === 'user' && (
                      <div className="text-xs text-[#ff003c] font-bold mb-2 tracking-wider font-mono text-glow-subtle">
                        ▸ OPERATOR
                      </div>
                    )}
                    {msg.role === 'assistant' && (msg.agent || msg.agent_name) && (
                      <div className="text-xs text-[#ff003c] font-bold mb-2 tracking-wider flex items-center gap-2 font-mono text-glow-subtle">
                        <span className="inline-block w-1.5 h-1.5 bg-[#ff003c] rounded-full animate-pulse shadow-[0_0_10px_rgba(255,49,49,0.8)]"></span>
                        ◆ {getAgentDisplayName(msg.agent || msg.agent_name || '')}
                      </div>
                    )}
                    {msg.role === 'assistant' ? (
                      <div className="text-sm leading-relaxed prose-invert max-w-none">
                        <MarkdownContent content={msg.content} />
                      </div>
                    ) : (
                      <>
                        {/* Display attached images if any */}
                        {msg.images && msg.images.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {msg.images.map((imgUrl, imgIndex) => (
                              <div key={imgIndex} className="relative">
                                <img 
                                  src={imgUrl} 
                                  alt={`Attached ${imgIndex + 1}`}
                                  className="max-w-[200px] max-h-[150px] rounded border border-[#ff003c]/40 object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">{msg.content}</div>
                      </>
                    )}
                    <div className={`text-[10px] mt-3 font-mono tracking-wider ${
                      msg.role === 'user' ? 'text-[#ff003c]/60' : 'text-gray-600'
                    }`}>
                      [{new Date(msg.timestamp).toLocaleTimeString()}]
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="w-full">
                  <div className="glass-panel border border-[#ff003c]/20 corner-cut px-6 py-4 max-w-full">
                    <div className="flex items-center gap-3 font-mono text-sm">
                      <Loader2 className="h-4 w-4 animate-spin text-[#ff003c]" />
                      <span className="text-[#ff003c] tracking-wider">PROCESSING REQUEST...</span>
                      <div className="flex gap-1 ml-2">
                        <span className="inline-block w-1 h-1 bg-[#ff003c] rounded-full animate-pulse" style={{animationDelay: '0ms'}}></span>
                        <span className="inline-block w-1 h-1 bg-[#ff003c] rounded-full animate-pulse" style={{animationDelay: '200ms'}}></span>
                        <span className="inline-block w-1 h-1 bg-[#ff003c] rounded-full animate-pulse" style={{animationDelay: '400ms'}}></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
          </div>
          
          {/* Spacer to push content to center when empty */}
          <div className="flex-1"></div>
        </div>
      </div>

      {/* Error display */}
      {error && (
        <div className="px-6 pb-2">
          <div className="max-w-3xl mx-auto">
            <div className="glass-panel border border-[#ff003c] corner-cut px-5 py-3 flex items-center gap-3 glow-red-strong">
              <AlertCircle className="h-5 w-5 text-[#ff003c] animate-pulse" />
              <div className="font-mono">
                <div className="text-[10px] text-[#ff003c] font-bold tracking-widest mb-1">⚠ SYSTEM ERROR</div>
                <span className="text-sm text-gray-300">{error}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat input area - NATURAL FLOW, not fixed */}
      <div className="px-6 pb-8 pt-4 border-t border-[#ff003c]/10">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-3">
            {/* Image attachments preview */}
            {attachedImages.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {attachedImages.map((img, index) => (
                  <div key={index} className="relative group">
                    <img 
                      src={img.preview} 
                      alt={`Attachment ${index + 1}`}
                      className="h-20 w-20 object-cover rounded border border-[#ff003c]/50"
                    />
                    <button 
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-[#ff003c] rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {/* File attachments preview */}
            {attachedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {attachedFiles.map((file, index) => (
                  <div key={index} className="glass-panel border border-[#ff003c]/30 corner-cut px-3 py-2 flex items-center gap-2 text-xs font-mono">
                    <Paperclip className="h-3 w-3 text-[#ff003c]" />
                    <span className="text-[#e0e0e0] max-w-[150px] truncate">{file.name}</span>
                    <button 
                      onClick={() => removeFile(index)}
                      className="text-[#ff003c] hover:text-white transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {/* Input container with proper layout - now with drag/drop and paste support */}
            <div 
              className="relative glass-dark border border-[#ff003c]/50 corner-cut shadow-2xl glow-red-input overflow-hidden transition-all duration-300"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <div className="flex items-end gap-3 px-5 py-4">
                {/* Terminal prompt indicator */}
                <div className="flex items-center pb-2 text-[#ff003c] font-mono text-lg font-bold text-glow-subtle">
                  &gt;_
                </div>

                {/* Textarea - grows to fill space with proper text color */}
                <Textarea
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onPaste={handlePaste}
                  placeholder="Enter command, paste screenshot, or drop image..."
                  className="flex-1 resize-none border-none bg-transparent focus:ring-0 focus-visible:ring-0 px-0 py-2 text-sm min-h-[44px] max-h-[200px] text-[#e0e0e0] placeholder:text-gray-600 font-body tracking-wide"
                  rows={1}
                  disabled={isLoading}
                />

                {/* Right controls - file attach + send */}
                <div className="flex items-center gap-3 pb-1">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelectUpdated}
                    multiple
                    className="hidden"
                    accept="image/*,.txt,.log,.json,.xml,.md,.py,.sh,.ps1"
                  />
                  <Button 
                    size="icon" 
                    variant="ghost"
                    className="h-10 w-10 transition-all duration-300 rounded-lg border border-[#ff003c]/30 hover:border-[#ff003c]/70 hover:bg-[#ff003c]/15 text-[#ff003c] hover:text-white hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                    title="Attach Image or File"
                  >
                    <Paperclip className="h-5 w-5" strokeWidth={2.5} />
                  </Button>
                  <Button 
                    size="icon" 
                    className={`h-11 w-11 transition-all duration-300 rounded-full font-mono ${
                      (message.trim() || attachedImages.length > 0) && !isLoading
                        ? 'bg-[#ff003c] hover:bg-[#ff003c]/90 border-2 border-[#ff003c] glow-red-strong shadow-[0_0_25px_rgba(255,49,49,0.7)] hover:scale-105 hover:shadow-[0_0_35px_rgba(255,49,49,0.8)]' 
                        : 'bg-black/60 border-2 border-[#ff003c]/20 cursor-not-allowed opacity-40'
                    }`}
                    onClick={handleSend}
                    disabled={(!message.trim() && attachedImages.length === 0) || isLoading}
                    title="Execute Command [ENTER]"
                  >
                    {isLoading ? (
                      <Loader2 className="h-5 w-5 text-white animate-spin" strokeWidth={2.5} />
                    ) : (
                      <ArrowUp className="h-6 w-6 text-white" strokeWidth={3} />
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Bottom info text - compact */}
            <div className="text-center mt-2">
              <div className="inline-flex items-center gap-2 glass-panel border border-[#ff003c]/20 corner-cut px-3 py-1 font-mono text-[10px] opacity-70">
                <span className="text-[#ff003c] font-bold tracking-wider animate-pulse text-glow-subtle">⚠</span>
                <span className="text-[#b0b0b0]">GUIDANCE ONLY</span>
                <span className="text-gray-500">│</span>
                <span className="text-gray-600">AUTHORIZATION REQUIRED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}