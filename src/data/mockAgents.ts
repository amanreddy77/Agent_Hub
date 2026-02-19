import { Agent } from '@/types';

export const mockAgents: Agent[] = [
  {
    id: 'manager-agent',
    name: 'Manager',
    description: 'Orchestrates tasks and coordinates between different agents',
    icon: 'briefcase',
    status: 'online',
    model: 'gpt-4-turbo',
    color: 'blue',
  },
  {
    id: 'image-generator-agent',
    name: 'Image Generator',
    description: 'Creates stunning images from text descriptions using AI',
    icon: 'image',
    status: 'online',
    model: 'claude-3-opus',
    color: 'purple',
  },
  {
    id: 'video-generator-agent',
    name: 'Video Generator',
    description: 'Generates creative videos and animations from prompts',
    icon: 'video',
    status: 'idle',
    model: 'gemini-1.5-pro',
    color: 'green',
  },
  {
    id: 'summarizer-agent',
    name: 'Summarizer',
    description: 'Condenses long documents and extracts key insights',
    icon: 'file-text',
    status: 'online',
    model: 'claude-3-sonnet',
    color: 'orange',
  },
];
