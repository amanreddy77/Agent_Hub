export type AgentStatus = 'online' | 'processing' | 'idle' | 'offline';

export type MessageRole = 'user' | 'assistant';

export type AIModel =
  // OpenAI
  | 'gpt-4-turbo'
  | 'gpt-4'
  | 'gpt-3.5-turbo'
  // Claude (Anthropic)
  | 'claude-3.5-sonnet'
  | 'claude-3-opus'
  | 'claude-3-sonnet'
  | 'claude-3-haiku'
  // Google Gemini
  | 'gemini-2.0-flash'
  | 'gemini-1.5-pro'
  | 'gemini-1.5-flash'
  // Grok (xAI)
  | 'grok-2'
  | 'grok-beta'
  // DeepSeek
  | 'deepseek-chat'
  | 'deepseek-coder'
  // OpenRouter
  | 'openrouter-auto';

export interface ModelOption {
  value: AIModel;
  label: string;
  provider: string;
  description?: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: AgentStatus;
  model: AIModel;
  color: string;
}

export interface Message {
  id: string;
  agentId: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface ChatHistory {
  [agentId: string]: Message[];
}

export interface AppState {
  agents: Agent[];
  activeAgentId: string | null;
  chatHistory: ChatHistory;
  isStreaming: boolean;
  isSidebarOpen: boolean;
  theme: 'light' | 'dark';
  user: User | null;
  isAuthLoading: boolean;
  selectedModel: AIModel;

  // Actions
  setActiveAgent: (agentId: string) => void;
  addMessage: (message: Message) => void;
  updateMessage: (messageId: string, content: string) => void;
  clearChat: (agentId: string) => void;
  toggleSidebar: () => void;
  toggleTheme: () => void;
  setStreaming: (isStreaming: boolean) => void;
  stopStreaming: () => void;
  updateAgentStatus: (agentId: string, status: AgentStatus) => void;
  setUser: (user: User | null) => void;
  setAuthLoading: (isLoading: boolean) => void;
  logout: () => void;
  setSelectedModel: (model: AIModel) => void;
}

export interface ToastConfig {
  id?: string;
  title?: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
}
