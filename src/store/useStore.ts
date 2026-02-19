import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Message, AgentStatus } from '@/types';
import { mockAgents } from '@/data/mockAgents';

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      agents: mockAgents,
      activeAgentId: mockAgents[0]?.id || null,
      chatHistory: {},
      isStreaming: false,
      isSidebarOpen: true,
      theme: 'dark',
      user: null,
      isAuthLoading: true,
      selectedModel: 'gpt-4-turbo',

      setActiveAgent: (agentId: string) => {
        set({ activeAgentId: agentId });
      },

      addMessage: (message: Message) => {
        set((state) => {
          const agentHistory = state.chatHistory[message.agentId] || [];
          return {
            chatHistory: {
              ...state.chatHistory,
              [message.agentId]: [...agentHistory, message],
            },
          };
        });
      },

      updateMessage: (messageId: string, content: string) => {
        set((state) => {
          const updatedHistory = { ...state.chatHistory };

          Object.keys(updatedHistory).forEach((agentId) => {
            updatedHistory[agentId] = updatedHistory[agentId].map((msg) =>
              msg.id === messageId ? { ...msg, content } : msg
            );
          });

          return { chatHistory: updatedHistory };
        });
      },

      clearChat: (agentId: string) => {
        set((state) => ({
          chatHistory: {
            ...state.chatHistory,
            [agentId]: [],
          },
        }));
      },

      toggleSidebar: () => {
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
      },

      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'dark' ? 'light' : 'dark';
          if (typeof document !== 'undefined') {
            if (newTheme === 'dark') {
              document.documentElement.classList.add('dark');
            } else {
              document.documentElement.classList.remove('dark');
            }
          }
          return { theme: newTheme };
        });
      },

      setStreaming: (isStreaming: boolean) => {
        set({ isStreaming });
      },

      stopStreaming: () => {
        set({ isStreaming: false });
      },

      updateAgentStatus: (agentId: string, status: AgentStatus) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === agentId ? { ...agent, status } : agent
          ),
        }));
      },

      setUser: (user) => {
        set({ user });
      },

      setAuthLoading: (isLoading: boolean) => {
        set({ isAuthLoading: isLoading });
      },

      logout: () => {
        set({ user: null });
      },

      setSelectedModel: (model) => {
        set({ selectedModel: model });
      },
    }),
    {
      name: 'chat-storage',
      partialize: (state) => ({
        chatHistory: state.chatHistory,
        theme: state.theme,
        activeAgentId: state.activeAgentId,
        user: state.user,
        selectedModel: state.selectedModel,
      }),
    }
  )
);
