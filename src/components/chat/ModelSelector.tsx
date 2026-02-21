import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { modelOptions, getModelByValue } from '@/data/models';
import { cn } from '@/utils/cn';

export const ModelSelector = () => {
  const { selectedModel, setSelectedModel } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentModel = getModelByValue(selectedModel);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelectModel = (modelValue: string) => {
    setSelectedModel(modelValue as any);
    setIsOpen(false);
  };

  // Group models by provider
  const providerGroups = modelOptions.reduce((acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  }, {} as Record<string, typeof modelOptions>);

  return (
    <div ref={dropdownRef} className="relative">
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all duration-200',
          'hover:bg-gray-100 dark:hover:bg-gray-800',
          'group',
          isOpen && 'bg-gray-100 dark:bg-gray-800'
        )}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate max-w-[100px]">
            {currentModel?.label || 'Model'}
          </span>
        </div>
        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 text-gray-400 dark:text-gray-500 transition-all duration-200 flex-shrink-0',
            'group-hover:text-gray-600 dark:group-hover:text-gray-300',
            isOpen && 'rotate-180 text-gray-600 dark:text-gray-300'
          )}
        />
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu - Opens Upwards */}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className={cn(
                'absolute bottom-full left-0 mb-3 w-[calc(100vw-2rem)] sm:w-96 max-w-md z-50',
                'bg-white dark:bg-gray-900',
                'border-2 border-gray-200 dark:border-gray-700',
                'rounded-2xl shadow-2xl shadow-gray-900/10 dark:shadow-black/30',
                'max-h-[420px] overflow-hidden',
                'backdrop-blur-xl'
              )}
            >
              <div className="p-2.5 overflow-y-auto max-h-[420px] custom-scrollbar">
                {Object.entries(providerGroups).map(([provider, models], idx) => (
                  <div key={provider} className={cn(idx > 0 && 'mt-3')}>
                    {/* Provider Header */}
                    <div className="px-2.5 py-1.5 mb-1">
                      <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {provider}
                      </span>
                    </div>

                    {/* Models */}
                    <div className="space-y-0.5">
                      {models.map((model) => {
                        const isSelected = selectedModel === model.value;
                        return (
                          <motion.button
                            key={model.value}
                            whileHover={{ x: 2 }}
                            onClick={() => handleSelectModel(model.value)}
                            className={cn(
                              'w-full text-left px-2.5 py-2 rounded-lg transition-all duration-200',
                              'hover:bg-gray-100 dark:hover:bg-gray-800',
                              'group/item',
                              isSelected && 'bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-950/30 dark:to-transparent border-l-2 border-blue-600 dark:border-blue-500'
                            )}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className={cn(
                                    'text-[13px] font-semibold transition-colors',
                                    isSelected
                                      ? 'text-blue-700 dark:text-blue-400'
                                      : 'text-gray-900 dark:text-white group-hover/item:text-gray-700 dark:group-hover/item:text-gray-200'
                                  )}>
                                    {model.label}
                                  </span>
                                </div>
                                {model.description && (
                                  <p className={cn(
                                    'text-[11px] mt-0.5 line-clamp-1 transition-colors',
                                    isSelected
                                      ? 'text-blue-600/70 dark:text-blue-400/70'
                                      : 'text-gray-500 dark:text-gray-400'
                                  )}>
                                    {model.description}
                                  </p>
                                )}
                              </div>
                              {isSelected && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                >
                                  <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" strokeWidth={2.5} />
                                </motion.div>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
