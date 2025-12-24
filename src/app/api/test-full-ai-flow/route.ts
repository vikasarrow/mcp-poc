import { NextRequest, NextResponse } from "next/server";
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { aiSlideGeneratorTool } from '@/ai/tools/ai-slide-generator';
import { appStore } from "@/app/store";
import * as fs from 'fs/promises';
import * as path from 'path';

export async function GET(request: NextRequest) {
  const simulate = request.nextUrl.searchParams.get('simulate') === 'true';
  
  try {
    // Log test start
    const logFile = path.join(process.cwd(), 'logs', `full-ai-flow-test-${new Date().toISOString().split('T')[0]}.log`);
    await fs.mkdir(path.dirname(logFile), { recursive: true });
    
    await fs.appendFile(logFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'test_started',
      simulate
    }) + '\n');

    // Clear slides and enable report mode
    appStore.getState().clearSlides();
    appStore.getState().mutate({ reportMode: true });

    if (simulate) {
      // Simulate what the OG AI would do
      const simulatedPrompt = `You are creating a portfolio performance report. 
      Generate a title slide with the following information:
      - Title: Portfolio Performance Report
      - Subtitle: Q4 2024 Analysis
      - Company: Tower360
      - Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}`;

      await fs.appendFile(logFile, JSON.stringify({
        timestamp: new Date().toISOString(),
        event: 'simulating_og_ai',
        prompt: simulatedPrompt
      }) + '\n');

      // Use the AI to generate the markdown
      const model = openai('gpt-4-turbo-preview');
      
      const { text: markdown } = await streamText({
        model,
        prompt: `Generate comprehensive markdown content for a presentation title slide based on this request: ${simulatedPrompt}
        
        Include:
        - Main title with # heading
        - Subtitle with ## heading  
        - Key information formatted nicely
        - Professional tone suitable for executives
        
        Return ONLY the markdown, no explanations.`,
        maxTokens: 500
      });

      await fs.appendFile(logFile, JSON.stringify({
        timestamp: new Date().toISOString(),
        event: 'markdown_generated',
        markdownLength: markdown.length,
        markdownPreview: markdown.substring(0, 100) + '...'
      }) + '\n');

      // Now call the AI slide generator tool as the OG AI would
      const toolResult = await aiSlideGeneratorTool.execute({
        markdown,
        slideType: 'title',
        context: {
          presentationType: 'portfolio_report',
          audience: 'executives',
          style: 'professional modern',
          companyBranding: {
            name: 'Tower360',
            primaryColor: '#0066CC'
          }
        }
      });

      await fs.appendFile(logFile, JSON.stringify({
        timestamp: new Date().toISOString(),
        event: 'tool_executed',
        result: toolResult
      }) + '\n');

      // Get final state
      const finalState = appStore.getState();
      
      return NextResponse.json({
        success: true,
        test: 'full_flow_simulation',
        markdown,
        toolResult,
        finalState: {
          reportMode: finalState.reportMode,
          slidesCount: finalState.currentSlides.length,
          slides: finalState.currentSlides.map(s => ({
            id: s.id,
            type: s.type,
            status: s.status,
            hasContent: !!s.content,
            contentPreview: s.content ? s.content.substring(0, 100) + '...' : null
          }))
        }
      });
    } else {
      // Just check the current state
      const state = appStore.getState();
      
      return NextResponse.json({
        success: true,
        test: 'state_check',
        state: {
          reportMode: state.reportMode,
          slidesCount: state.currentSlides.length,
          slides: state.currentSlides.map(s => ({
            id: s.id,
            type: s.type,
            status: s.status,
            hasContent: !!s.content
          }))
        }
      });
    }
  } catch (error) {
    console.error('Full flow test failed:', error);
    
    const logFile = path.join(process.cwd(), 'logs', `full-ai-flow-test-${new Date().toISOString().split('T')[0]}.log`);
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