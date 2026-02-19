import { ModelOption, AIModel } from '@/types';

export const modelOptions: ModelOption[] = [
  // OpenAI
  {
    value: 'gpt-4-turbo',
    label: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Most capable, multimodal model',
  },
  {
    value: 'gpt-4',
    label: 'GPT-4',
    provider: 'OpenAI',
    description: 'Previous generation flagship model',
  },
  {
    value: 'gpt-3.5-turbo',
    label: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    description: 'Fast and efficient for most tasks',
  },

  // Claude (Anthropic)
  {
    value: 'claude-3.5-sonnet',
    label: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    description: 'Best balance of intelligence and speed',
  },
  {
    value: 'claude-3-opus',
    label: 'Claude 3 Opus',
    provider: 'Anthropic',
    description: 'Most intelligent Claude model',
  },
  {
    value: 'claude-3-sonnet',
    label: 'Claude 3 Sonnet',
    provider: 'Anthropic',
    description: 'Balanced performance',
  },
  {
    value: 'claude-3-haiku',
    label: 'Claude 3 Haiku',
    provider: 'Anthropic',
    description: 'Fastest Claude model',
  },

  // Google Gemini
  {
    value: 'gemini-2.0-flash',
    label: 'Gemini 2.0 Flash',
    provider: 'Google',
    description: 'Latest and fastest Gemini',
  },
  {
    value: 'gemini-1.5-pro',
    label: 'Gemini 1.5 Pro',
    provider: 'Google',
    description: 'Advanced reasoning and analysis',
  },
  {
    value: 'gemini-1.5-flash',
    label: 'Gemini 1.5 Flash',
    provider: 'Google',
    description: 'Fast and efficient',
  },

  // Grok (xAI)
  {
    value: 'grok-2',
    label: 'Grok 2',
    provider: 'xAI',
    description: 'Latest Grok model',
  },
  {
    value: 'grok-beta',
    label: 'Grok Beta',
    provider: 'xAI',
    description: 'Experimental features',
  },

  // DeepSeek
  {
    value: 'deepseek-chat',
    label: 'DeepSeek Chat',
    provider: 'DeepSeek',
    description: 'General conversation model',
  },
  {
    value: 'deepseek-coder',
    label: 'DeepSeek Coder',
    provider: 'DeepSeek',
    description: 'Specialized for coding tasks',
  },

  // OpenRouter
  {
    value: 'openrouter-auto',
    label: 'OpenRouter Auto',
    provider: 'OpenRouter',
    description: 'Automatically selects best model',
  },
];

export const getModelByValue = (value: AIModel): ModelOption | undefined => {
  return modelOptions.find((model) => model.value === value);
};

export const modelsByProvider = modelOptions.reduce((acc, model) => {
  if (!acc[model.provider]) {
    acc[model.provider] = [];
  }
  acc[model.provider].push(model);
  return acc;
}, {} as Record<string, ModelOption[]>);
