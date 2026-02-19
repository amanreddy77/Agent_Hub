import { useState, useCallback } from 'react';
import { useStore } from '@/store/useStore';
import { Message } from '@/types';
import toast from 'react-hot-toast';

export const useChat = () => {
  const { addMessage, updateMessage, setStreaming, updateAgentStatus, activeAgentId } = useStore();
  const [abortController, setAbortController] = useState<AbortController | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!activeAgentId || !content.trim()) return;

      // Add user message
      const userMessage: Message = {
        id: `user-${Date.now()}`,
        agentId: activeAgentId,
        role: 'user',
        content: content.trim(),
        timestamp: new Date(),
      };

      addMessage(userMessage);

      // Prepare AI response
      const aiMessageId = `ai-${Date.now()}`;
      const aiMessage: Message = {
        id: aiMessageId,
        agentId: activeAgentId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        isStreaming: true,
      };

      addMessage(aiMessage);
      setStreaming(true);
      updateAgentStatus(activeAgentId, 'processing');

      // Create abort controller for this request
      const controller = new AbortController();
      setAbortController(controller);

      try {
        // Simulate streaming response
        await simulateStreamingResponse(
          aiMessageId,
          content,
          controller.signal,
          (chunk: string) => {
            updateMessage(aiMessageId, chunk);
          }
        );

        updateAgentStatus(activeAgentId, 'online');
      } catch (error: any) {
        if (error.name === 'AbortError') {
          toast.error('Response generation stopped');
        } else {
          toast.error('Failed to get response');
          console.error('Chat error:', error);
        }
        updateAgentStatus(activeAgentId, 'idle');
      } finally {
        setStreaming(false);
        setAbortController(null);
      }
    },
    [activeAgentId, addMessage, updateMessage, setStreaming, updateAgentStatus]
  );

  const stopGeneration = useCallback(() => {
    if (abortController) {
      abortController.abort();
      setAbortController(null);
      setStreaming(false);
    }
  }, [abortController, setStreaming]);

  return { sendMessage, stopGeneration };
};

// Simulate streaming response (replace with actual API call)
async function simulateStreamingResponse(
  messageId: string,
  userInput: string,
  signal: AbortSignal,
  onChunk: (chunk: string) => void
) {
  const responses = [
    "I understand you're asking about: ",
    userInput,
    '\n\nHere\'s a comprehensive response:\n\n',
    '• This is a simulated streaming response\n',
    '• In production, this would connect to your AI backend\n',
    '• The response streams in real-time for better UX\n\n',
    '```typescript\n',
    'const example = "You can even stream code blocks!";\n',
    'console.log(example);\n',
    '```\n\n',
    'Feel free to ask follow-up questions!',
  ];

  let accumulated = '';

  for (const chunk of responses) {
    if (signal.aborted) {
      throw new Error('AbortError');
    }

    accumulated += chunk;
    onChunk(accumulated);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 50 + Math.random() * 100));
  }
}
