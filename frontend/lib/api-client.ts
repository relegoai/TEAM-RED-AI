import type { ChatRequest, ChatResponse, Conversation, ImageData } from '@/types/chat';

const API_BASE = '/api';

class APIClient {
  /**
   * Send a chat message and get AI response
   */
  async sendMessage(
    message: string, 
    conversationId?: string,
    images?: ImageData[]
  ): Promise<ChatResponse> {
    const response = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversation_id: conversationId,
        images,
      } as ChatRequest),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(error.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get conversation history by ID
   */
  async getConversation(conversationId: string): Promise<Conversation> {
    const response = await fetch(`${API_BASE}/conversations/${conversationId}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch conversation: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * List all conversations
   */
  async listConversations(): Promise<{ conversations: Array<{ id: string; title: string; message_count: number; updated_at: string }> }> {
    const response = await fetch(`${API_BASE}/conversations`);
    
    if (!response.ok) {
      throw new Error(`Failed to list conversations: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Check backend health
   */
  async checkHealth(): Promise<{ status: string; message: string; timestamp: string }> {
    const response = await fetch(`${API_BASE}/health`);
    
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.statusText}`);
    }

    return response.json();
  }
}

export const apiClient = new APIClient();
