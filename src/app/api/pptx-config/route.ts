import { NextResponse } from 'next/server';

// Import the configuration directly from the slide-agent-config module
// This avoids circular fetch issues
let pptxConversionConfig = {
  provider: 'openai',
  model: 'gpt-4.1-mini'
};

// Export function to update config (called from slide-agent-config route)
export function updatePptxConfig(config: any) {
  pptxConversionConfig = config;
}

// Export function to get config (for internal use)
export function getPptxConfig() {
  return pptxConversionConfig;
}

// This endpoint is used by the presentation viewer to get PPTX conversion config
export async function GET() {
  return NextResponse.json({
    success: true,
    modelConfig: pptxConversionConfig
  });
}