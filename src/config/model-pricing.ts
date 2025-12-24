// Model Pricing Configuration
// Updated: June 17, 2025 - Added stable Gemini 2.5 models
// Prices are per 1M tokens (input/output)

export interface ModelPricing {
  provider: string;
  model: string;
  maxContext: string;
  inputPricePer1M: number;  // USD per 1M input tokens
  outputPricePer1M: number; // USD per 1M output tokens
  notes: string;
}

export const MODEL_PRICING: Record<string, ModelPricing> = {
  // OpenAI Models
  'gpt-4.1': {
    provider: 'openai',
    model: 'gpt-4.1',
    maxContext: '1M tokens',
    inputPricePer1M: 2.00,
    outputPricePer1M: 8.00,
    notes: 'Flagship "reasoning-plus" model (Apr 2025)'
  },
  'gpt-4.1-mini': {
    provider: 'openai',
    model: 'gpt-4.1-mini',
    maxContext: '128K tokens',
    inputPricePer1M: 0.40,
    outputPricePer1M: 1.60,
    notes: 'Cost-efficient tier (May 2025)'
  },
  'gpt-4o': {
    provider: 'openai',
    model: 'gpt-4o',
    maxContext: '128K tokens',
    inputPricePer1M: 2.50, // Estimated based on typical OpenAI pricing
    outputPricePer1M: 10.00,
    notes: 'Multimodal GPT-4 model'
  },
  'gpt-4o-mini': {
    provider: 'openai',
    model: 'gpt-4o-mini',
    maxContext: '128K tokens',
    inputPricePer1M: 0.15, // Estimated based on typical mini pricing
    outputPricePer1M: 0.60,
    notes: 'Faster, cheaper GPT-4 variant'
  },

  // Anthropic Models
  'claude-sonnet-4-20250514': {
    provider: 'anthropic',
    model: 'claude-sonnet-4-20250514',
    maxContext: '200K tokens',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
    notes: 'Successor to Sonnet 3.7 (May 2025)'
  },
  'claude-3-7-sonnet-20250219': {
    provider: 'anthropic',
    model: 'claude-3-7-sonnet-20250219',
    maxContext: '200K tokens',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
    notes: 'Iterative upgrade (Mar 2025)'
  },
  'claude-3-5-sonnet-20241022': {
    provider: 'anthropic',
    model: 'claude-3-5-sonnet-20241022',
    maxContext: '200K tokens',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
    notes: 'Fast and capable Claude model'
  },
  'claude-3-5-haiku-20241022': {
    provider: 'anthropic',
    model: 'claude-3-5-haiku-20241022',
    maxContext: '200K tokens',
    inputPricePer1M: 0.80,
    outputPricePer1M: 4.00,
    notes: 'Budget model (Nov 2024)'
  },
  'claude-3-opus-20240229': {
    provider: 'anthropic',
    model: 'claude-3-opus-20240229',
    maxContext: '200K tokens',
    inputPricePer1M: 15.00, // Estimated based on typical Opus pricing
    outputPricePer1M: 75.00,
    notes: 'Most capable Claude 3 model'
  },
  'claude-3-sonnet-20240229': {
    provider: 'anthropic',
    model: 'claude-3-sonnet-20240229',
    maxContext: '200K tokens',
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
    notes: 'Balanced performance'
  },
  'claude-3-haiku-20240307': {
    provider: 'anthropic',
    model: 'claude-3-haiku-20240307',
    maxContext: '200K tokens',
    inputPricePer1M: 0.25, // Estimated based on typical Haiku pricing
    outputPricePer1M: 1.25,
    notes: 'Fastest Claude model'
  },

  // Google Models - New Stable Gemini 2.5 (June 17, 2025)
  'gemini-2.5-pro': {
    provider: 'google',
    model: 'gemini-2.5-pro',
    maxContext: '2M tokens',
    inputPricePer1M: 1.25,
    outputPricePer1M: 10.00,
    notes: 'Stable thinking model - highest accuracy (June 2025)'
  },
  'gemini-2.5-flash': {
    provider: 'google',
    model: 'gemini-2.5-flash',
    maxContext: '1M tokens',
    inputPricePer1M: 0.30,
    outputPricePer1M: 2.50,
    notes: 'Stable thinking model - best price-performance (June 2025)'
  },
  'gemini-2.5-flash-lite-preview-06-17': {
    provider: 'google',
    model: 'gemini-2.5-flash-lite-preview-06-17',
    maxContext: '1M tokens',
    inputPricePer1M: 0.15,
    outputPricePer1M: 1.25,
    notes: 'Most cost-efficient 2.5 model for high-throughput (June 2025)'
  },
  'gemini-2.0-flash': {
    provider: 'google',
    model: 'gemini-2.0-flash',
    maxContext: '1M tokens',
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.60,
    notes: 'Stable 2.0 Flash model'
  },
  
  // Legacy Gemini models (for backward compatibility)
  'gemini-2.5-flash-preview-05-20': {
    provider: 'google',
    model: 'gemini-2.5-flash-preview-05-20',
    maxContext: '≤200K tokens (≤128K for discounted tier)',
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.60,
    notes: 'Legacy preview - use gemini-2.5-flash instead'
  },
  'gemini-2.5-pro-preview-06-05': {
    provider: 'google',
    model: 'gemini-2.5-pro-preview-06-05',
    maxContext: '≤200K tokens',
    inputPricePer1M: 1.25,
    outputPricePer1M: 10.00,
    notes: 'Legacy preview - use gemini-2.5-pro instead'
  },
  'gemini-2.0-flash-exp': {
    provider: 'google',
    model: 'gemini-2.0-flash-exp',
    maxContext: '128K tokens',
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.60,
    notes: 'Legacy experimental - use gemini-2.0-flash instead'
  },
  'gemini-1.5-pro': {
    provider: 'google',
    model: 'gemini-1.5-pro',
    maxContext: '128K tokens',
    inputPricePer1M: 3.50,
    outputPricePer1M: 10.50,
    notes: 'Legacy Gemini Pro model'
  },
  'gemini-1.5-flash': {
    provider: 'google',
    model: 'gemini-1.5-flash',
    maxContext: '128K tokens',
    inputPricePer1M: 0.35,
    outputPricePer1M: 1.05,
    notes: 'Legacy fast code generation'
  }
};

// Helper function to calculate cost
export function calculateTokenCost(
  modelId: string,
  inputTokens: number,
  outputTokens: number
): { inputCost: number; outputCost: number; totalCost: number } | null {
  const pricing = MODEL_PRICING[modelId];
  if (!pricing) {
    console.warn(`No pricing data found for model: ${modelId}`);
    return null;
  }

  const inputCost = (inputTokens / 1_000_000) * pricing.inputPricePer1M;
  const outputCost = (outputTokens / 1_000_000) * pricing.outputPricePer1M;
  const totalCost = inputCost + outputCost;

  return {
    inputCost: Number(inputCost.toFixed(6)),
    outputCost: Number(outputCost.toFixed(6)),
    totalCost: Number(totalCost.toFixed(6))
  };
}

// Helper function to get pricing info for a model
export function getModelPricing(modelId: string): ModelPricing | null {
  return MODEL_PRICING[modelId] || null;
}

// Helper function to format cost for display
export function formatCost(cost: number): string {
  if (cost < 0.001) {
    return `$${(cost * 1000).toFixed(3)}k`; // Show in thousandths
  } else if (cost < 1) {
    return `$${cost.toFixed(4)}`;
  } else {
    return `$${cost.toFixed(2)}`;
  }
} 