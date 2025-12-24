import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { slideOrchestrator } from "@/lib/slides/orchestrator";
import { logger } from "@/lib/slides/debug-logger";

export async function GET(request: NextRequest) {
  try {
    logger.info('TestSlideFlow', 'Starting test flow');
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Start presentation
    slideOrchestrator.startPresentation({
      title: "Test Presentation",
      presentationType: "test",
      company: "Test Company",
      author: "Test Author"
    });
    
    // Add a test slide
    slideOrchestrator.queueSlide({
      type: 'title',
      title: 'Test Title Slide',
      content: {
        subtitle: 'This is a test',
        date: new Date().toISOString()
      }
    });
    
    // Wait a bit for processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Get final state
    const finalState = appStore.getState();
    
    const result = {
      success: true,
      reportMode: finalState.reportMode,
      slidesCount: finalState.currentSlides.length,
      slides: finalState.currentSlides.map(s => ({
        id: s.id,
        type: s.type,
        status: s.status,
        hasContent: !!s.content,
        contentPreview: s.content ? s.content.substring(0, 100) + '...' : null
      })),
      orchestratorStatus: slideOrchestrator.getStatus()
    };
    
    logger.info('TestSlideFlow', 'Test completed', result);
    
    return NextResponse.json(result);
  } catch (error) {
    logger.error('TestSlideFlow', 'Test failed', { error });
    return NextResponse.json({ 
      error: 'Test failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}