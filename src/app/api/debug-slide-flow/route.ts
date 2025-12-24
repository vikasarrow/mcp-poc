import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';
import { slideGeneratorTools } from '@/ai/tools/slide-generator';

export async function GET() {
  try {
    console.log('[DebugSlideFlow] Starting debug flow...');
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    appStore.getState().clearSlides();
    
    // Test 1: Start presentation
    console.log('[DebugSlideFlow] Test 1: Starting presentation...');
    const startResult = await slideGeneratorTools.startPresentation.execute({
      context: {
        title: "Debug Test Presentation",
        company: "Tower360",
        author: "Debug Test"
      }
    });
    console.log('[DebugSlideFlow] Start result:', startResult);
    
    // Test 2: Generate AI slide
    console.log('[DebugSlideFlow] Test 2: Generating AI slide...');
    const slideResult = await slideGeneratorTools.ai_slide_generator.execute({
      markdown: `# Debug Test Slide
      
## This is a test slide

### Key Points:
- Testing slide generation
- Verifying the flow works
- Checking HTML output

### Data Table:
| Metric | Value |
|--------|-------|
| Assets | 42 |
| Revenue | €12.4M |
| Occupancy | 87.5% |`
    });
    
    console.log('[DebugSlideFlow] Slide result:', {
      success: slideResult.success,
      htmlLength: slideResult.htmlLength,
      metadata: slideResult.metadata
    });
    
    // Wait for updates
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Get final state
    const state = appStore.getState();
    
    return NextResponse.json({
      success: true,
      tests: {
        startPresentation: startResult,
        aiSlideGeneration: {
          success: slideResult.success,
          htmlLength: slideResult.htmlLength,
          metadata: slideResult.metadata
        }
      },
      finalState: {
        reportMode: state.reportMode,
        slidesCount: state.currentSlides.length,
        slides: state.currentSlides.map(s => ({
          id: s.id,
          status: s.status,
          type: s.type,
          contentLength: s.content?.length || 0
        }))
      },
      message: 'Check the UI - you should see the slide in the preview if everything worked'
    });
  } catch (error) {
    console.error('[DebugSlideFlow] Error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}