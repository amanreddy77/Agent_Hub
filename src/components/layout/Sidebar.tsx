import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';
import {
  Plus,
  Settings,
  Sun,
  Moon,
  Bot,
  Briefcase,
  Scale,
  Search,
  FileText,
  LogOut,
  User as UserIcon,
} from 'lucide-react';
import { IconButton } from '../ui/IconButton';
import { AgentStatus } from '@/types';

const getIcon = (iconName: string) => {
  const icons: Record<string, any> = {
    briefcase: Briefcase,
    scale: Scale,
    search: Search,
    'file-text': FileText,
  };
  return icons[iconName] || Bot;
};

export const Sidebar = () => {
  const {
    agents,
    activeAgentId,
    setActiveAgent,
    isSidebarOpen,
    toggleSidebar,
    theme,
    toggleTheme,
    user,
  } = useStore();
  const { logout } = useAuth();

  const getStatusColor = (status: AgentStatus) => {
    switch (status) {
      case 'online':
        return 'bg-emerald-500';
      case 'processing':
        return 'bg-blue-500 animate-pulse';
      case 'idle':
        return 'bg-amber-500';
      case 'offline':
        return 'bg-gray-400';
    }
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

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <motion.aside
        initial={false}
        animate={{
          x: typeof window !== 'undefined' && window.innerWidth >= 1024
            ? 0
            : (isSidebarOpen ? 0 : -256),
          width: typeof window !== 'undefined' && window.innerWidth >= 1024
            ? (isSidebarOpen ? 256 : 64)
            : 256,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className={cn(
          'fixed lg:relative h-full z-50',
          'bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800',
          'flex flex-col overflow-hidden'
        )}
      >
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className={cn("px-3 py-5", isSidebarOpen && "-mb-1")}>
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-gray-900 dark:text-white" strokeWidth={2} />
              <h1 className="text-base font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                AgentHub
              </h1>
            </div>
          ) : (
            <div className="w-full flex justify-center">
              <Bot className="w-5 h-5 text-gray-900 dark:text-white" strokeWidth={2} />
            </div>
          )}
        </div>
      </div>

      {/* Agents List */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        {isSidebarOpen && (
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400 px-2 mb-2">
            Agents
          </div>
        )}

        <div className="space-y-1">
          {agents.map((agent) => {
            const Icon = getIcon(agent.icon);
            const isActive = activeAgentId === agent.id;

            return (
              <button
                key={agent.id}
                onClick={() => {
                  setActiveAgent(agent.id);
                  // Close sidebar on mobile when agent is selected
                  if (window.innerWidth < 1024) {
                    toggleSidebar();
                  }
                }}
                className={cn(
                  'w-full rounded-md text-left transition-colors duration-150',
                  'flex items-center group relative',
                  isSidebarOpen ? 'px-2 py-2 gap-2.5' : 'p-2 justify-center',
                  isActive
                    ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
                )}
                title={!isSidebarOpen ? agent.name : undefined}
              >
                {/* Icon */}
                <div className="relative">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0',
                      getAgentColor(agent.color)
                    )}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  {/* Status Dot - shown in collapsed mode */}
                  {!isSidebarOpen && (
                    <div
                      className={cn(
                        'absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-white dark:border-gray-950',
                        getStatusColor(agent.status)
                      )}
                    />
                  )}
                </div>

                {/* Agent Info - only shown when expanded */}
                {isSidebarOpen && (
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-medium text-sm truncate">
                        {agent.name}
                      </h3>
                      {/* Status Dot */}
                      <div
                        className={cn(
                          'w-1.5 h-1.5 rounded-full flex-shrink-0',
                          getStatusColor(agent.status)
                        )}
                      />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Add Agent Button */}
        <button
          className={cn(
            'w-full mt-2 rounded-md text-left',
            'flex items-center',
            'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white',
            'hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-150',
            isSidebarOpen ? 'px-2 py-2 gap-2.5' : 'p-2 justify-center'
          )}
          title={!isSidebarOpen ? 'New Agent' : undefined}
        >
          <div className="w-8 h-8 rounded-md flex items-center justify-center bg-gray-100 dark:bg-gray-800">
            <Plus className="w-4 h-4" strokeWidth={2} />
          </div>
          {isSidebarOpen && (
            <span className="text-sm font-medium whitespace-nowrap">New Agent</span>
          )}
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="p-2">
          <div className={cn("flex gap-1", isSidebarOpen ? "flex-row" : "flex-col")}>
            <IconButton
              onClick={toggleTheme}
              className="flex-1"
              title="Toggle theme"
              size="sm"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </IconButton>
            <IconButton
              className="flex-1"
              title="Settings"
              size="sm"
            >
              <Settings className="w-4 h-4" />
            </IconButton>
          </div>
        </div>

        {/* User Profile & Logout - Single Line */}
        {user && (
          <div className="px-3 py-3 border-t border-gray-200 dark:border-gray-800">
            {isSidebarOpen ? (
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-900 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                      <UserIcon className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {user.displayName || 'User'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors flex-shrink-0"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            ) : (
              <button
                onClick={logout}
                className="w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors flex items-center justify-center"
                title="Logout"
              >
                <LogOut className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.aside>
    </>
  );
};
