import { NextResponse } from 'next/server';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';
import { appStore } from '@/app/store';

export async function GET() {
  try {
    console.log('\n=== TESTING AI SLIDE FLOW ===');
    
    // Step 1: Check initial state
    const initialState = appStore.getState();
    console.log('1. Initial state:', {
      reportMode: initialState.reportMode,
      slides: initialState.currentSlides.length
    });
    
    // Step 2: Enable report mode
    console.log('2. Enabling report mode...');
    appStore.getState().mutate({ reportMode: true });
    
    // Step 3: Call the AI slide handler
    const testMarkdown = '# AI Flow Test\n\n## Testing the complete flow\n\n- This should trigger MCP\n- Generate HTML\n- Update UI';
    
    console.log('3. Calling aiSlideHandler.handleSlideRequest...');
    const slideId = 'test-ai-flow-' + Date.now();
    
    const result = await aiSlideHandler.handleSlideRequest({
      slideId,
      markdown: testMarkdown
    });
    
    console.log('4. Result from aiSlideHandler:', {
      success: result.success,
      hasHtml: !!result.html,
      htmlLength: result.html?.length || 0,
      metadata: result.metadata
    });
    
    // Step 4: Check final state
    const finalState = appStore.getState();
    console.log('5. Final state:', {
      reportMode: finalState.reportMode,
      slides: finalState.currentSlides.length,
      lastSlide: finalState.currentSlides[finalState.currentSlides.length - 1]
    });
    
    return NextResponse.json({
      testFlow: 'complete',
      initialState: {
        reportMode: initialState.reportMode,
        slidesCount: initialState.currentSlides.length
      },
      result: {
        success: result.success,
        hasHtml: !!result.html,
        htmlLength: result.html?.length || 0,
        metadata: result.metadata
      },
      finalState: {
        reportMode: finalState.reportMode,
        slidesCount: finalState.currentSlides.length,
        lastSlideId: finalState.currentSlides[finalState.currentSlides.length - 1]?.id
      },
      message: 'Check console logs for detailed flow'
    });
  } catch (error) {
    console.error('=== ERROR IN AI FLOW TEST ===', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}