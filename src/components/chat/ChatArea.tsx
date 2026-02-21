import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { ChatMessage } from './ChatMessage';
import { EmptyState } from './EmptyState';
import { ChatInput } from './ChatInput';
import { motion } from 'framer-motion';

export const ChatArea = () => {
  const { chatHistory, activeAgentId } = useStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const messages = activeAgentId ? chatHistory[activeAgentId] || [] : [];
  const hasMessages = messages.length > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!hasMessages) {
    // Empty state with centered input
    return (
      <div className="flex-1 flex flex-col overflow-y-auto bg-white dark:bg-gray-950">
        <div className="flex-1 flex items-center justify-center px-3 sm:px-4">
          <EmptyState />
        </div>
        <div className="pb-6 sm:pb-8 px-3 sm:px-4">
          <div className="max-w-3xl mx-auto">
            <ChatInput centered />
          </div>
        </div>
      </div>
    );
  }

  // Has messages - normal layout
  return (
    <div
      ref={chatContainerRef}
      className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 bg-white dark:bg-gray-950"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-3xl mx-auto"
      >
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </motion.div>
    </div>
  );
};
