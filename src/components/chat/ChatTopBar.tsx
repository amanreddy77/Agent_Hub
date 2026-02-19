import { useStore } from '@/store/useStore';
import { IconButton } from '../ui/IconButton';
import { Trash2, Menu, MoreHorizontal, Bot, Briefcase, Image, Video, FileText, Download } from 'lucide-react';
import { cn } from '@/utils/cn';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';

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

export const ChatTopBar = () => {
  const { agents, activeAgentId, clearChat, toggleSidebar, chatHistory } = useStore();
  const activeAgent = agents.find((a) => a.id === activeAgentId);

  const handleClearChat = () => {
    if (activeAgentId && confirm('Are you sure you want to clear this chat?')) {
      clearChat(activeAgentId);
      toast.success('Chat cleared');
    }
  };

  const handleDownloadPDF = () => {
    if (!activeAgentId || !activeAgent) return;

    const messages = chatHistory[activeAgentId] || [];
    if (messages.length === 0) {
      toast.error('No messages to download');
      return;
    }

    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      const maxWidth = pageWidth - (margin * 2);
      let yPosition = margin;

      // Add title
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text(`${activeAgent.name} - Chat Session`, margin, yPosition);
      yPosition += 10;

      // Add date
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const date = new Date().toLocaleString();
      doc.text(`Generated: ${date}`, margin, yPosition);
      yPosition += 15;

      // Add messages
      doc.setFontSize(11);
      messages.forEach((message, index) => {
        // Check if we need a new page
        if (yPosition > pageHeight - margin - 20) {
          doc.addPage();
          yPosition = margin;
        }

        // Message header
        doc.setFont('helvetica', 'bold');
        const role = message.role === 'user' ? 'You' : activeAgent.name;
        doc.text(role, margin, yPosition);
        yPosition += 7;

        // Message content
        doc.setFont('helvetica', 'normal');
        const lines = doc.splitTextToSize(message.content, maxWidth);

        // Check if content fits on current page
        const contentHeight = lines.length * 6;
        if (yPosition + contentHeight > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }

        lines.forEach((line: string) => {
          doc.text(line, margin, yPosition);
          yPosition += 6;
        });

        yPosition += 8; // Space between messages
      });

      // Save the PDF
      const filename = `${activeAgent.name.replace(/\s+/g, '_')}_chat_${Date.now()}.pdf`;
      doc.save(filename);
      toast.success('Chat downloaded successfully');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to download chat');
    }
  };

  if (!activeAgent) return null;

  const Icon = getIcon(activeAgent.icon);

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-3">
        <IconButton onClick={toggleSidebar} size="sm">
          <Menu className="w-5 h-5" />
        </IconButton>

        <div className="flex items-center gap-3">
          <div className={cn(
            'w-8 h-8 rounded-md flex items-center justify-center',
            getAgentColor(activeAgent.color)
          )}>
            <Icon className="w-4 h-4" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
              {activeAgent.name}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {activeAgent.model}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <IconButton onClick={handleDownloadPDF} title="Download as PDF" size="sm">
          <Download className="w-4 h-4" />
        </IconButton>
        <IconButton onClick={handleClearChat} title="Clear chat" size="sm">
          <Trash2 className="w-4 h-4" />
        </IconButton>
        <IconButton title="More options" size="sm">
          <MoreHorizontal className="w-4 h-4" />
        </IconButton>
      </div>
    </div>
  );
};
