import { motion } from 'framer-motion';
import { Message } from '@/types';
import { useStore } from '@/store/useStore';
import { formatTime } from '@/utils/formatDate';
import { cn } from '@/utils/cn';
import {
  User,
  Loader2,
  Bot,
  Briefcase,
  Image,
  Video,
  FileText,
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';

interface ChatMessageProps {
  message: Message;
}

const getIcon = (iconName: string) => {
  const icons: Record<string, any> = {
    briefcase: Briefcase,
    image: Image,
    video: Video,
    'file-text': FileText,
  };
  return icons[iconName] || Bot;
};

const getAgentColor = (color: string) => {
  const colors: Record<string, string> = {
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    orange: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  };
  return colors[color] || 'bg-gray-500/10 text-gray-600 dark:text-gray-400';
};

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const { agents } = useStore();
  const agent = agents.find((a) => a.id === message.agentId);
  const isUser = message.role === 'user';
  const Icon = agent ? getIcon(agent.icon) : Bot;

  if (isUser) {
    // User message - right aligned
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="group relative mb-6 sm:mb-8 flex justify-end"
      >
        <div className="flex gap-2 sm:gap-4 max-w-[90%] sm:max-w-[80%]">
          {/* Message Content */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-baseline gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 justify-end">
              <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                {formatTime(new Date(message.timestamp))}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
                You
              </span>
            </div>

            {/* Message Body */}
            <div className="text-xs sm:text-sm text-gray-900 dark:text-gray-100 leading-relaxed text-right">
              <p className="whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>

          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-300" strokeWidth={2} />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Assistant message - left aligned
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="group relative mb-6 sm:mb-8"
    >
      <div className="flex gap-2 sm:gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className={cn(
            'w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center',
            getAgentColor(agent?.color || 'blue')
          )}>
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
          </div>
        </div>

        {/* Message Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-baseline gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
            <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
              {agent?.name || 'Assistant'}
            </span>
            <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
              {formatTime(new Date(message.timestamp))}
            </span>
          </div>

          {/* Message Body */}
          <div className="text-xs sm:text-sm text-gray-900 dark:text-gray-100 leading-relaxed">
            {message.content ? (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <MarkdownRenderer content={message.content} />
              </div>
            ) : null}
            {message.isStreaming && message.content && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-1 h-3 sm:w-1.5 sm:h-4 bg-gray-900 dark:bg-white ml-0.5 align-middle"
              />
            )}
            {message.isStreaming && !message.content && (
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 py-1.5 sm:py-2">
                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                <span className="text-xs sm:text-sm">Thinking...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
