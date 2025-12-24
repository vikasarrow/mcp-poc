import { NextRequest, NextResponse } from "next/server";
import { handleMCPSlideToolCall } from "@/lib/slides/mcp-bridge";
import { appStore } from "@/app/store";
import { logger } from "@/lib/slides/debug-logger";

export async function GET(request: NextRequest) {
  try {
    logger.info('TestMCPBridge', 'Starting MCP bridge test');
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Simulate MCP tool calls
    const startResult = await handleMCPSlideToolCall('startPresentation', {
      context: {
        title: 'Portfolio Performance Report',
        company: 'Tower360',
        author: 'Tower360 AI Assistant',
        presentationType: 'portfolio_report'
      }
    });
    
    logger.info('TestMCPBridge', 'Start presentation result', startResult);
    
    // Add a title slide
    const addSlideResult = await handleMCPSlideToolCall('addSlide', {
      slide: {
        type: 'title',
        title: 'Portfolio Performance Report',
        content: {
          subtitle: 'Q4 2024 Analysis',
          author: 'Tower360 AI Assistant'
        }
      }
    });
    
    logger.info('TestMCPBridge', 'Add slide result', addSlideResult);
    
    // Wait for processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Get final state
    const finalState = appStore.getState();
    
    const result = {
      success: true,
      startResult,
      addSlideResult,
      reportMode: finalState.reportMode,
      slidesCount: finalState.currentSlides.length,
      slides: finalState.currentSlides.map(s => ({
        id: s.id,
        type: s.type,
        status: s.status,
        hasContent: !!s.content,
        contentPreview: s.content ? s.content.substring(0, 100) + '...' : null
      }))
    };
    
    logger.info('TestMCPBridge', 'Test completed', result);
    
    return NextResponse.json(result);
  } catch (error) {
    logger.error('TestMCPBridge', 'Test failed', { error });
    return NextResponse.json({ 
      error: 'Test failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}