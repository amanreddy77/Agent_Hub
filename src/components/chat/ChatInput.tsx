import { useState, KeyboardEvent } from 'react';
import TextareaAutosize from 'react-textarea-autosize';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Square, Paperclip } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useChat } from '@/hooks/useChat';
import { cn } from '@/utils/cn';
import { ModelSelector } from './ModelSelector';

interface ChatInputProps {
  centered?: boolean;
}

export const ChatInput = ({ centered = false }: ChatInputProps) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { isStreaming } = useStore();
  const { sendMessage, stopGeneration } = useChat();

  const handleSubmit = async () => {
    if (!input.trim() || isStreaming) return;

    const messageContent = input;
    setInput('');
    await sendMessage(messageContent);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const hasContent = input.trim().length > 0;

  return (
    <div className={cn(
      'relative bg-gradient-to-b from-transparent via-gray-50/50 to-gray-50 dark:via-gray-950/50 dark:to-gray-950',
      !centered && 'border-t border-gray-200/50 dark:border-gray-800/50'
    )}>
      {/* Gradient overlay for smooth transition */}
      <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/0 to-white/80 dark:from-gray-950/0 dark:to-gray-950/80 pointer-events-none" />

      <div className={cn(
        'relative px-3 sm:px-4 pb-3 sm:pb-4 pt-3 sm:pt-4',
        !centered && 'max-w-4xl mx-auto'
      )}>
        {/* Input Container */}
        <div
          className={cn(
            'relative group',
            'transition-all duration-300 ease-out'
          )}
        >
          <div
            className={cn(
              'relative flex items-center gap-1.5 sm:gap-2.5 px-2 sm:px-3 py-1.5 sm:py-2',
              'rounded-[16px] sm:rounded-[20px] transition-all duration-300',
              'border-2',
              isFocused || hasContent
                ? 'border-gray-900/20 dark:border-gray-100/20 shadow-xl shadow-gray-900/5 dark:shadow-gray-100/5'
                : 'border-gray-200 dark:border-gray-800 shadow-sm',
              'bg-white dark:bg-gray-900',
              'backdrop-blur-xl'
            )}
          >
            {/* Model Selector - Inside input */}
            <div className="flex-shrink-0 hidden sm:block">
              <ModelSelector />
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 flex-shrink-0 hidden sm:block" />

            {/* Textarea */}
            <TextareaAutosize
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Ask anything..."
              disabled={isStreaming}
              minRows={1}
              maxRows={6}
              className={cn(
                'flex-1 bg-transparent resize-none outline-none',
                'text-sm sm:text-[15px] leading-[1.5] text-gray-900 dark:text-gray-100',
                'placeholder:text-gray-400 dark:placeholder:text-gray-500',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'py-0.5'
              )}
            />

            {/* Action Buttons */}
            <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
              {/* Attachment Button - Hidden on mobile */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {}}
                disabled={isStreaming}
                className={cn(
                  'p-2 rounded-lg transition-all duration-200',
                  'hover:bg-gray-100 dark:hover:bg-gray-800',
                  'disabled:opacity-30 disabled:cursor-not-allowed',
                  'group/attach',
                  'hidden sm:flex'
                )}
                title="Attach file (Coming soon)"
              >
                <Paperclip
                  className={cn(
                    'w-4 h-4 transition-colors',
                    'text-gray-400 dark:text-gray-500',
                    'group-hover/attach:text-gray-600 dark:group-hover/attach:text-gray-300'
                  )}
                  strokeWidth={2}
                />
              </motion.button>

              {/* Send/Stop Button */}
              <AnimatePresence mode="wait">
                {isStreaming ? (
                  <motion.button
                    key="stop"
                    initial={{ scale: 0.8, opacity: 0, rotate: -90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.8, opacity: 0, rotate: 90 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    onClick={stopGeneration}
                    className={cn(
                      'p-1.5 sm:p-2 rounded-lg transition-all duration-200',
                      'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700',
                      'shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/25',
                      'active:scale-95'
                    )}
                    title="Stop generating"
                  >
                    <Square className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white fill-current" strokeWidth={2} />
                  </motion.button>
                ) : (
                  <motion.button
                    key="send"
                    initial={{ scale: 0.8, opacity: 0, rotate: -90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.8, opacity: 0, rotate: 90 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    onClick={handleSubmit}
                    disabled={!hasContent}
                    className={cn(
                      'p-1.5 sm:p-2 rounded-lg transition-all duration-200',
                      hasContent
                        ? 'bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 shadow-md shadow-gray-900/15 dark:shadow-white/15 hover:shadow-lg active:scale-95'
                        : 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-40'
                    )}
                    title={hasContent ? 'Send message (Enter)' : 'Type a message'}
                  >
                    <ArrowUp
                      className={cn(
                        'w-3.5 h-3.5 sm:w-4 sm:h-4 transition-all duration-200',
                        hasContent
                          ? 'text-white dark:text-gray-900'
                          : 'text-gray-400 dark:text-gray-600'
                      )}
                      strokeWidth={2.5}
                    />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Character count hint (subtle) */}
          {input.length > 2000 && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -bottom-8 right-2 px-2.5 py-1 rounded-full bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-[10px] font-medium shadow-lg"
            >
              {input.length.toLocaleString()} chars
            </motion.div>
          )}
        </div>

        {/* Footer Text */}
        {!centered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-1.5 sm:mt-2 px-2"
          >
            <p className="text-[9px] sm:text-[10px] text-gray-400 dark:text-gray-600 text-center font-medium tracking-wide">
              AgentHub can make mistakes. Verify important information.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
