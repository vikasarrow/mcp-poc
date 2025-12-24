import { NextRequest, NextResponse } from "next/server";
import { autonomousSlideAgent } from "@/lib/slides/ai-slide-handler";
import { appStore } from "@/app/store";
import * as fs from 'fs/promises';
import * as path from 'path';

// Test markdown content
const testMarkdown = `# Portfolio Performance Report
## Q4 2024 Financial Analysis

**Prepared by**: Tower360 AI Assistant  
**Date**: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}  
**Client**: Tower360 GmbH

### Executive Summary

The portfolio has demonstrated exceptional performance in Q4 2024, exceeding all key performance indicators and delivering strong returns across all asset classes.

### Key Performance Metrics

| Metric | Value | Change | Target |
|--------|-------|--------|--------|
| **Total Revenue** | €5.2M | +12% YoY | €4.8M |
| **Net Operating Income** | €4.1M | +15% YoY | €3.8M |
| **Occupancy Rate** | 94.5% | +2.3% | 92% |
| **Average Rent** | €32.50/sqft | +4.2% | €31/sqft |

### Asset Performance Highlights

- **Total Assets Under Management**: 45 properties
- **Total Leasable Area**: 2.3M sqft
- **Geographic Distribution**: 
  - Munich: 40%
  - Frankfurt: 35%
  - Berlin: 25%

### Investment Returns

**ROI**: 18.5% (exceeding target by 3.5%)  
**IRR**: 22.3% (above industry average of 18%)  
**Cap Rate**: 6.8% (stable)

### Strategic Achievements

1. **Digital Transformation**: Launched AI-powered tenant portal
2. **Sustainability**: 5 properties achieved LEED certification
3. **Market Expansion**: Acquired 3 prime assets in growth markets
4. **Operational Efficiency**: Reduced costs by 8% through automation`;

export async function GET(request: NextRequest) {
  const directTest = request.nextUrl.searchParams.get('direct') === 'true';
  
  try {
    // Log test start
    const logFile = path.join(process.cwd(), 'logs', `autonomous-slide-test-${new Date().toISOString().split('T')[0]}.log`);
    await fs.mkdir(path.dirname(logFile), { recursive: true });
    await fs.appendFile(logFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'test_started',
      directTest
    }) + '\n');

    // Clear existing slides
    appStore.getState().clearSlides();
    appStore.getState().mutate({ reportMode: true });

    if (directTest) {
      // Direct test of the autonomous agent in MCP server
      const response = await fetch('http://localhost:3000/api/mcp-tool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          server: 'slide-generator',
          tool: 'generate_slide_ai',
          arguments: {
            slideId: `test-autonomous-${Date.now()}`,
            markdown: testMarkdown
          }
        })
      });

      const result = await response.json();
      
      // Log result
      await fs.appendFile(logFile, JSON.stringify({
        timestamp: new Date().toISOString(),
        event: 'direct_test_complete',
        success: result.content?.[0]?.text ? true : false
      }) + '\n');

      if (result.content?.[0]?.text) {
        const parsedResult = JSON.parse(result.content[0].text);
        return NextResponse.json({
          success: true,
          test: 'direct_mcp_test',
          result: parsedResult,
          metadata: parsedResult.metadata,
          htmlPreview: parsedResult.html?.substring(0, 200) + '...'
        });
      }
    } else {
      // Test through the client tool
      const { aiSlideGeneratorTool } = await import('@/ai/tools/ai-slide-generator');
      
      const startTime = Date.now();
      const result = await aiSlideGeneratorTool.execute({
        markdown: testMarkdown
      });
      const duration = Date.now() - startTime;
      
      // Get final state
      const finalState = appStore.getState();
      
      await fs.appendFile(logFile, JSON.stringify({
        timestamp: new Date().toISOString(),
        event: 'client_test_complete',
        duration,
        success: result.success,
        metadata: result.metadata
      }) + '\n');
      
      return NextResponse.json({
        success: true,
        test: 'client_tool_test',
        duration: `${duration}ms`,
        result,
        finalState: {
          reportMode: finalState.reportMode,
          slidesCount: finalState.currentSlides.length,
          slides: finalState.currentSlides.map(s => ({
            id: s.id,
            type: s.type,
            status: s.status,
            hasContent: !!s.content,
            contentLength: s.content?.length || 0
          }))
        }
      });
    }
  } catch (error) {
    console.error('Autonomous slide test failed:', error);
    
    const logFile = path.join(process.cwd(), 'logs', `autonomous-slide-test-${new Date().toISOString().split('T')[0]}.log`);
    await fs.appendFile(logFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'test_failed',
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }) + '\n').catch(() => {});
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Test failed',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}