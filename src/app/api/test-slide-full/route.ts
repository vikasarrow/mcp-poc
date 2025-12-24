import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';

export async function GET() {
  try {
    console.log('[TestSlideFull] Starting full slide generation test...');
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Clear existing slides for a clean test
    appStore.getState().clearSlides();
    
    // Wait a moment for UI to update
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Test markdown content
    const testMarkdown = `# Portfolio Overview
## Q4 2024 Performance Report

### Key Metrics
- Total Assets: 42
- Occupancy Rate: 87.5%
- Annual Revenue: €12.4M

### Top Performing Assets
| Asset | Location | Occupancy |
|-------|----------|-----------|
| Tower A | Berlin | 95% |
| Plaza B | Munich | 92% |
| Center C | Hamburg | 88% |

### Revenue Breakdown
- Office Space: €8.2M (66%)
- Retail: €3.1M (25%)
- Parking: €1.1M (9%)`;

    console.log('[TestSlideFull] Generating slide with AI...');
    
    // Generate slide using AI
    const result = await aiSlideHandler.handleSlideRequest({
      slideId: `test-full-${Date.now()}`,
      markdown: testMarkdown
    });
    
    console.log('[TestSlideFull] AI generation result:', {
      success: result.success,
      htmlLength: result.htmlLength,
      metadata: result.metadata
    });
    
    // Wait for the slide to be fully updated in the store
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Get current state
    const state = appStore.getState();
    const slides = state.currentSlides;
    
    console.log('[TestSlideFull] Final state:', {
      reportMode: state.reportMode,
      slidesCount: slides.length,
      slides: slides.map(s => ({
        id: s.id,
        status: s.status,
        type: s.type,
        contentLength: s.content?.length || 0
      }))
    });
    
    return NextResponse.json({
      success: true,
      message: 'Test completed - check the UI for the generated slide',
      aiResult: {
        success: result.success,
        htmlLength: result.htmlLength,
        metadata: result.metadata
      },
      currentState: {
        reportMode: state.reportMode,
        slidesCount: slides.length,
        slides: slides.map(s => ({
          id: s.id,
          status: s.status,
          type: s.type,
          contentLength: s.content?.length || 0,
          contentPreview: s.status === 'complete' ? s.content?.substring(0, 200) + '...' : null
        }))
      }
    });
  } catch (error) {
    console.error('[TestSlideFull] Error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}