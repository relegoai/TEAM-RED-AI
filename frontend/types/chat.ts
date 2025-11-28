export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  agent?: string;
  agent_name?: string; // Backend uses this field name
  images?: string[]; // Image URLs for display
}

export interface ImageData {
  base64: string;
  mimeType: string;
}

export interface ChatRequest {
  message: string;
  conversation_id?: string;
  images?: ImageData[];
}

export interface ChatResponse {
  message: string;
  conversation_id: string;
  timestamp: string;
  agent_name?: string;
}

export interface Conversation {
  id: string;
  title?: string;
  messages: ChatMessage[];
  created_at?: string;
  updated_at?: string;
  lastUpdated?: string;
}
