import { NextResponse } from 'next/server';
import { updatePptxConfig, getPptxConfig } from '../pptx-config/route';

// Store configuration in memory (in production, use a database or persistent storage)
let slideAgentConfig = {
  provider: 'anthropic',
  model: 'claude-sonnet-4-20250514',
  temperature: 0.8,
  maxTokens: 4000
};

// PPTX config is now managed in pptx-config/route.ts

// Available models for Slide Generation Agent (needs creative capabilities)
const slideAgentModels = {
  openai: [
    { id: 'gpt-4.1', name: 'GPT-4.1', description: 'Latest GPT-4 model with enhanced capabilities' },
    { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini', description: 'Fast and efficient GPT-4.1 variant' },
    { id: 'gpt-4o', name: 'GPT-4 Omni', description: 'Multimodal GPT-4 model' },
    { id: 'gpt-4o-mini', name: 'GPT-4 Omni Mini', description: 'Faster, cheaper GPT-4 variant' }
  ],
  anthropic: [
    { id: 'claude-sonnet-4-20250514', name: 'Claude 4 Sonnet', description: 'Latest Claude model with enhanced capabilities' },
    { id: 'claude-3-5-sonnet-20241022', name: 'Claude 3.5 Sonnet', description: 'Fast and capable Claude model' },
    { id: 'claude-3-opus-20240229', name: 'Claude 3 Opus', description: 'Most capable Claude 3 model' }
  ],
  google: [
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', description: 'Stable thinking model - highest accuracy (June 2025)' },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Stable thinking model - best price-performance (June 2025)' },
    { id: 'gemini-2.5-flash-lite-preview-06-17', name: 'Gemini 2.5 Flash-Lite', description: 'Most cost-efficient 2.5 model for high-throughput (June 2025)' },
    { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', description: 'Stable 2.0 Flash model' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', description: 'Legacy Gemini Pro model' }
  ]
};

// Available models for PPTX Conversion Agent (optimized for code generation)
const pptxAgentModels = {
  openai: [
    { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini', description: 'Fast and efficient, ideal for PPTX conversion' },
    { id: 'gpt-4.1', name: 'GPT-4.1', description: 'Latest GPT-4 model for complex slides' },
    { id: 'gpt-4o', name: 'GPT-4 Omni', description: 'Multimodal model for advanced layouts' },
    { id: 'gpt-4o-mini', name: 'GPT-4 Omni Mini', description: 'Fast conversion for simple slides' }
  ],
  anthropic: [
    { id: 'claude-sonnet-4-20250514', name: 'Claude 4 Sonnet', description: 'Latest Claude with superior code generation' },
    { id: 'claude-3-7-sonnet-20250219', name: 'Claude 3.7 Sonnet', description: 'Enhanced Claude model for precise PPTX code' },
    { id: 'claude-3-5-sonnet-20241022', name: 'Claude 3.5 Sonnet', description: 'Fast and accurate code generation' },
    { id: 'claude-3-sonnet-20240229', name: 'Claude 3 Sonnet', description: 'Balanced performance' },
    { id: 'claude-3-haiku-20240307', name: 'Claude 3 Haiku', description: 'Fastest Claude model' }
  ],
  google: [
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Stable thinking model for quick PPTX conversion (June 2025)' },
    { id: 'gemini-2.5-flash-lite-preview-06-17', name: 'Gemini 2.5 Flash-Lite', description: 'Most cost-efficient for high-volume PPTX generation (June 2025)' },
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', description: 'Most advanced Gemini for complex slides (June 2025)' },
    { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', description: 'Stable 2.0 Flash for code generation' },
    { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash', description: 'Legacy fast code generation' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', description: 'Legacy advanced code understanding' }
  ]
};

export async function GET() {
  return NextResponse.json({
    success: true,
    config: slideAgentConfig,
    pptxConfig: getPptxConfig(),
    availableModels: {
      slideAgent: slideAgentModels,
      pptxAgent: pptxAgentModels
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Handle both slide agent config and pptx config
    if (body.config) {
      // Validate provider
      if (body.config.provider && !slideAgentModels[body.config.provider as keyof typeof slideAgentModels]) {
        return NextResponse.json({
          success: false,
          error: 'Invalid provider for slide agent'
        }, { status: 400 });
      }
      
      // Validate model
      if (body.config.provider && body.config.model) {
        const models = slideAgentModels[body.config.provider as keyof typeof slideAgentModels];
        const validModel = models.find(m => m.id === body.config.model);
        if (!validModel) {
          return NextResponse.json({
            success: false,
            error: 'Invalid model for slide agent provider'
          }, { status: 400 });
        }
      }
      
      // Update slide agent configuration
      slideAgentConfig = {
        ...slideAgentConfig,
        ...body.config
      };
      console.log('Updated slide agent config:', slideAgentConfig);
    }
    
    if (body.pptxConfig) {
      // Validate PPTX provider
      if (body.pptxConfig.provider && !pptxAgentModels[body.pptxConfig.provider as keyof typeof pptxAgentModels]) {
        return NextResponse.json({
          success: false,
          error: 'Invalid provider for PPTX conversion'
        }, { status: 400 });
      }
      
      // Validate PPTX model
      if (body.pptxConfig.provider && body.pptxConfig.model) {
        const models = pptxAgentModels[body.pptxConfig.provider as keyof typeof pptxAgentModels];
        const validModel = models.find(m => m.id === body.pptxConfig.model);
        if (!validModel) {
          return NextResponse.json({
            success: false,
            error: 'Invalid model for PPTX conversion provider'
          }, { status: 400 });
        }
      }
      
      // Update PPTX configuration
      updatePptxConfig(body.pptxConfig);
      console.log('Updated PPTX conversion config:', body.pptxConfig);
    }
    
    return NextResponse.json({
      success: true,
      config: slideAgentConfig,
      pptxConfig: getPptxConfig()
    });
  } catch (error) {
    console.error('Error updating slide agent config:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to update configuration'
    }, { status: 500 });
  }
}