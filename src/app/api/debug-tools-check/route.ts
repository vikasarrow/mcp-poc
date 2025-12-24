import { NextResponse } from 'next/server';
import { mcpClientsManager } from "@/app/api/mcp/mcp-manager";
import { slideGeneratorTools } from '@/ai/tools/slide-generator';

export async function GET() {
  try {
    // Get MCP tools
    const mcpTools = mcpClientsManager.tools();
    
    // Check if there's a conflict
    const mcpSlideGenerator = mcpTools['slide-generator_ai_slide_generator'];
    const ourSlideGenerator = slideGeneratorTools.ai_slide_generator;
    
    console.log('[DebugToolsCheck] MCP tool exists:', !!mcpSlideGenerator);
    console.log('[DebugToolsCheck] Our tool exists:', !!ourSlideGenerator);
    console.log('[DebugToolsCheck] Our tool has execute:', !!(ourSlideGenerator as any)?.execute);
    console.log('[DebugToolsCheck] Our tool execute type:', typeof (ourSlideGenerator as any)?.execute);
    
    // Log all slide-generator MCP tools
    const slideGeneratorMCPTools = Object.keys(mcpTools).filter(k => k.startsWith('slide-generator'));
    console.log('[DebugToolsCheck] All slide-generator MCP tools:', slideGeneratorMCPTools);
    
    return NextResponse.json({
      mcpToolExists: !!mcpSlideGenerator,
      ourToolExists: !!ourSlideGenerator,
      ourToolHasExecute: !!(ourSlideGenerator as any)?.execute,
      allSlideGeneratorMCPTools: slideGeneratorMCPTools,
      slideGeneratorToolsKeys: Object.keys(slideGeneratorTools),
      message: 'Check console logs for details'
    });
  } catch (error) {
    console.error('[DebugToolsCheck] Error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}