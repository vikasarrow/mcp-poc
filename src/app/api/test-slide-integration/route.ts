import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';

export async function POST() {
  try {
    console.log('\n========== SLIDE INTEGRATION TEST ==========');
    
    // 1. Enable report mode
    console.log('1. Enabling report mode...');
    appStore.getState().mutate({ reportMode: true });
    
    // 2. Clear existing slides
    console.log('2. Clearing existing slides...');
    appStore.getState().clearSlides();
    
    // 3. Wait a moment for UI to update
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // 4. Create test markdown
    const testMarkdown = `# Integration Test Slide

## This is a test of the complete flow

### Key Points:
- MCP Tool Call
- AI Generation
- Store Update
- UI Rendering

**Status**: If you see this, everything works!`;
    
    // 5. Call the AI slide handler
    console.log('3. Calling AI slide handler...');
    const result = await aiSlideHandler.handleSlideRequest({
      slideId: 'integration-test-' + Date.now(),
      markdown: testMarkdown
    });
    
    console.log('4. AI handler result:', {
      success: result.success,
      slideId: result.slideId,
      htmlLength: result.htmlLength,
      metadata: result.metadata
    });
    
    // 6. Wait for the slide to be updated (remember the 1 second delay)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 7. Check the final state
    const finalState = appStore.getState();
    const slides = finalState.currentSlides;
    const testSlide = slides.find(s => s.id === result.slideId);
    
    console.log('5. Final state check:', {
      reportMode: finalState.reportMode,
      totalSlides: slides.length,
      testSlide: testSlide ? {
        id: testSlide.id,
        status: testSlide.status,
        contentLength: testSlide.content?.length,
        hasContent: !!testSlide.content,
        contentPreview: testSlide.content?.substring(0, 200) + '...'
      } : null
    });
    
    console.log('========== TEST COMPLETE ==========\n');
    
    return NextResponse.json({
      success: true,
      result: {
        slideId: result.slideId,
        htmlLength: result.htmlLength,
        metadata: result.metadata
      },
      finalState: {
        reportMode: finalState.reportMode,
        totalSlides: slides.length,
        testSlideFound: !!testSlide,
        testSlideStatus: testSlide?.status,
        testSlideHasContent: !!testSlide?.content
      }
    });
    
  } catch (error) {
    console.error('Integration test failed:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}