import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { slideOrchestrator } from "@/lib/slides/orchestrator";
import { mcpClientsManager } from "@/app/api/mcp/mcp-manager";

export async function GET(request: NextRequest) {
  try {
    // Get current state
    const state = appStore.getState();
    
    // Get available MCP tools
    const tools = mcpClientsManager.tools();
    const slideGeneratorTools = Object.keys(tools).filter(key => key.startsWith('slide-generator'));
    
    // Check if slide-generator MCP is available
    const hasSlideGenerator = slideGeneratorTools.length > 0;
    
    const diagnostics = {
      store: {
        reportMode: state.reportMode,
        currentSlidesCount: state.currentSlides.length,
        slides: state.currentSlides.map(s => ({
          id: s.id,
          type: s.type,
          status: s.status,
          hasContent: !!s.content,
          contentLength: s.content?.length || 0
        }))
      },
      mcp: {
        hasSlideGenerator,
        slideGeneratorTools,
        totalTools: Object.keys(tools).length
      },
      orchestrator: slideOrchestrator.getStatus()
    };
    
    return NextResponse.json(diagnostics);
  } catch (error) {
    console.error('Diagnostics error:', error);
    return NextResponse.json({ 
      error: 'Failed to get diagnostics',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}