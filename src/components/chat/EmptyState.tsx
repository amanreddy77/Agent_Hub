import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { cn } from '@/utils/cn';
import {
  MessageSquare,
  FileSearch,
  Lightbulb,
  Code,
  Bot,
  Briefcase,
  Image,
  Video,
  FileText,
} from 'lucide-react';

const suggestions = [
  {
    icon: MessageSquare,
    title: 'Start a conversation',
    description: 'Ask me anything',
  },
  {
    icon: FileSearch,
    title: 'Analyze documents',
    description: 'Upload and process files',
  },
  {
    icon: Lightbulb,
    title: 'Get insights',
    description: 'Extract key information',
  },
  {
    icon: Code,
    title: 'Write code',
    description: 'Generate and debug',
  },
];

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
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    orange: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800',
  };
  return colors[color] || 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800';
};

export const EmptyState = () => {
  const { agents, activeAgentId } = useStore();
  const activeAgent = agents.find((a) => a.id === activeAgentId);
  const Icon = activeAgent ? getIcon(activeAgent.icon) : Bot;

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-3xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className={cn(
              'w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center border',
              getAgentColor(activeAgent?.color || 'blue')
            )}>
              <Icon className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />
            </div>
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3">
            {activeAgent?.name || 'AI Assistant'}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-md mx-auto px-2">
            {activeAgent?.description || 'How can I help you today?'}
          </p>
        </div>

        {/* Suggestions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          {suggestions.map((suggestion, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                'p-3 sm:p-4 rounded-lg text-left',
                'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800',
                'hover:bg-gray-50 dark:hover:bg-gray-800',
                'transition-colors duration-150'
              )}
            >
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 rounded-md bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                  <suggestion.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-xs sm:text-sm text-gray-900 dark:text-white mb-0.5">
                    {suggestion.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                    {suggestion.description}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Model Info */}
        <div className="mt-6 sm:mt-8 text-center">
          <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
            Model: <span className="font-medium">{activeAgent?.model || 'AI'}</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
