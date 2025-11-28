'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, MessageSquare, Search } from 'lucide-react';
import { Sidebar } from '@/components/sidebar';
import { apiClient } from '@/lib/api-client';

interface ConversationItem {
  id: string;
  title: string;
  message_count: number;
  updated_at: string;
}

export default function ConversationsPage() {
  const router = useRouter();
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setIsLoading(true);
      const data = await apiClient.listConversations();
      setConversations(data.conversations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load conversations');
      console.error('Error loading conversations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleConversationClick = (conversationId: string) => {
    router.push(`/?conversation=${conversationId}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-[#ff003c]/20 px-8 py-6 glass-panel">
          <h1 className="text-4xl font-bold text-white mb-2 font-mono">
            <span className="text-[#ff003c] text-glow-red">[ ARCHIVED OPERATIONS ]</span>
          </h1>
          <p className="text-gray-500 text-sm font-mono tracking-wider">
            {conversations.length} conversation{conversations.length !== 1 ? 's' : ''} logged in system database
          </p>
        </div>

        {/* Search */}
        <div className="px-8 py-5 border-b border-[#ff003c]/20 glass-panel">
          <div className="relative max-w-3xl">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
              <Search className="h-4 w-4 text-[#ff003c]" />
              <span className="text-[#ff003c] font-mono text-sm font-bold">&gt;</span>
            </div>
            <input
              type="text"
              placeholder="Search operation logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full glass-panel border border-[#ff003c]/30 corner-cut pl-16 pr-4 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#ff003c] glow-red font-mono text-sm tracking-wide"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-[#ff003c]" />
                <span className="text-gray-500 font-mono text-sm tracking-wider">LOADING DATABASE...</span>
              </div>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <div className="glass-panel border border-[#ff003c] corner-cut p-8 glow-red-strong">
                <MessageSquare className="h-12 w-12 mb-4 opacity-50 text-[#ff003c] mx-auto" />
                <p className="text-lg font-medium font-mono text-white mb-2">⚠ ERROR LOADING OPERATIONS</p>
                <p className="text-sm mt-2 text-gray-400 font-mono">{error}</p>
              </div>
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <MessageSquare className="h-16 w-16 mb-4 opacity-20 text-[#ff003c]" />
              <p className="text-lg font-medium font-mono text-gray-400">
                {searchQuery ? '✕ NO MATCHES FOUND' : '∅ NO ARCHIVED OPERATIONS'}
              </p>
              <p className="text-sm mt-2 font-mono text-gray-600">
                {searchQuery ? 'Refine search parameters' : 'Initialize new operation to begin'}
              </p>
            </div>
          ) : (
            <div className="max-w-4xl space-y-3">
              {filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => handleConversationClick(conv.id)}
                  className="w-full text-left glass-panel hover:bg-[#ff003c]/5 border border-[#ff003c]/20 hover:border-[#ff003c]/50 corner-cut p-6 transition-all group glow-red"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] text-[#ff003c] font-mono font-bold tracking-widest">▸ OP</span>
                        <h3 className="text-white font-medium text-base font-mono truncate group-hover:text-[#ff003c] transition-colors">
                          {conv.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-xs font-mono tracking-wider">
                        [{conv.message_count} message{conv.message_count !== 1 ? 's' : ''}] │ LOGGED
                      </p>
                    </div>
                    <div className="text-gray-600 text-xs ml-4 whitespace-nowrap font-mono">
                      {formatDate(conv.updated_at)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
