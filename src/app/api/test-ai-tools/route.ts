import { NextRequest, NextResponse } from "next/server";
import { slideGeneratorTools } from "@/ai/tools/slide-generator";
import { appStore } from "@/app/store";

export async function POST(request: NextRequest) {
  try {
    console.log('[TestAITools] Starting test...');
    
    // Clear slides and enable report mode
    appStore.getState().clearSlides();
    appStore.getState().mutate({ reportMode: true });
    
    console.log('[TestAITools] Report mode enabled, calling tools...');
    
    // Test the tools directly
    const startResult = await slideGeneratorTools.startPresentation.execute({
      context: {
        title: "Test Presentation from API",
        company: "Tower360",
        author: "Test System"
      }
    });
    
    console.log('[TestAITools] Start presentation result:', startResult);
    
    // Add a slide
    const slideResult = await slideGeneratorTools.addSlide.execute({
      slide: {
        type: 'title',
        title: 'Welcome to Test Presentation',
        content: {
          subtitle: 'Testing AI Tools Integration',
          date: new Date().toISOString()
        }
      }
    });
    
    console.log('[TestAITools] Add slide result:', slideResult);
    
    // Wait a bit for processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Check final state
    const state = appStore.getState();
    
    return NextResponse.json({
      success: true,
      startResult,
      slideResult,
      finalState: {
        reportMode: state.reportMode,
        slidesCount: state.currentSlides.length,
        slides: state.currentSlides.map(s => ({
          id: s.id,
          type: s.type,
          status: s.status,
          hasContent: !!s.content,
          contentLength: s.content?.length || 0
        }))
      }
    });
    
  } catch (error) {
    console.error('[TestAITools] Error:', error);
    return NextResponse.json({ 
      error: 'Test failed',
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}