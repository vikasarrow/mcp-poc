import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('[TestMCPDirect] Testing direct MCP call...');
    
    // Test the MCP tool directly
    const response = await fetch('http://localhost:3000/api/mcp-tool', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        server: 'slide-generator',
        tool: 'generate_slide_ai',
        arguments: {
          slideId: 'test-direct-' + Date.now(),
          markdown: '# Direct Test\n\n## This is a direct MCP test\n\n- Testing if MCP server works\n- Should generate HTML\n- With beautiful design'
        }
      })
    });
    
    const result = await response.json();
    
    console.log('[TestMCPDirect] Result:', result);
    
    // Try to parse the content if it exists
    let parsedContent = null;
    if (result.content?.[0]?.text) {
      try {
        parsedContent = JSON.parse(result.content[0].text);
      } catch (e) {
        console.error('[TestMCPDirect] Failed to parse content:', e);
      }
    }
    
    return NextResponse.json({
      success: true,
      mpcResponse: result,
      parsedContent,
      hasHtml: !!parsedContent?.html,
      htmlLength: parsedContent?.html?.length || 0,
      message: 'Direct MCP test completed - check console logs'
    });
  } catch (error) {
    console.error('[TestMCPDirect] Error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}