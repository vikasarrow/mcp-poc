import { NextResponse } from 'next/server';
import { slideGeneratorTools } from '@/ai/tools/slide-generator';
import { appStore } from '@/app/store';

export async function POST() {
  try {
    console.log('[VerifyToolExecution] Testing our tool wrapper directly...');
    
    // Clear slides
    appStore.getState().clearSlides();
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Test calling our tool directly
    const testMarkdown = `# Test Slide Direct
    
## This is a direct test

- Testing if our wrapper works
- Should see console logs
- Should update store`;

    console.log('[VerifyToolExecution] Calling our ai_slide_generator.execute()...');
    
    // Call our tool's execute function directly
    const result = await slideGeneratorTools.ai_slide_generator.execute({ 
      markdown: testMarkdown 
    });
    
    console.log('[VerifyToolExecution] Result from our tool:', result);
    
    // Check store state
    const state = appStore.getState();
    console.log('[VerifyToolExecution] Store state after execution:', {
      reportMode: state.reportMode,
      slidesCount: state.currentSlides.length,
      slides: state.currentSlides.map(s => ({
        id: s.id,
        status: s.status,
        contentLength: s.content?.length
      }))
    });
    
    return NextResponse.json({
      success: true,
      toolResult: result,
      storeState: {
        reportMode: state.reportMode,
        slidesCount: state.currentSlides.length,
        slides: state.currentSlides.map(s => ({
          id: s.id,
          status: s.status,
          type: s.type,
          contentLength: s.content?.length || 0
        }))
      },
      message: 'Check console logs for detailed execution trace'
    });
  } catch (error) {
    console.error('[VerifyToolExecution] Error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}