import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { slideOrchestrator } from "@/lib/slides/orchestrator";
import { logger } from "@/lib/slides/debug-logger";

export async function GET(request: NextRequest) {
  try {
    logger.info('TestCompleteFlow', 'Starting complete test flow');
    
    // Clear any existing slides
    appStore.getState().clearSlides();
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Start presentation
    slideOrchestrator.startPresentation({
      title: "Portfolio Performance Report Q4 2024",
      company: "Tower360",
      author: "AI Assistant",
      presentationType: "quarterly-report"
    });
    
    // Add multiple slides to test queue processing
    slideOrchestrator.queueSlide({
      type: 'title',
      title: 'Portfolio Performance Report',
      content: {
        subtitle: 'Q4 2024 Analysis',
        date: 'January 2025'
      }
    });
    
    slideOrchestrator.queueSlide({
      type: 'metrics',
      title: 'Key Performance Indicators',
      content: {
        revenue: { value: 5.2, unit: 'M€', trend: 'up' },
        occupancyRate: { value: 94.5, unit: '%', trend: 'stable' },
        noi: { value: 4.1, unit: 'M€', trend: 'up' },
        roi: { value: 8.7, unit: '%', trend: 'up' }
      }
    });
    
    slideOrchestrator.queueSlide({
      type: 'chart',
      title: 'Revenue Trends',
      content: {
        chartType: 'line',
        data: {
          labels: ['Q1', 'Q2', 'Q3', 'Q4'],
          datasets: [{
            label: 'Revenue (M€)',
            data: [4.2, 4.5, 4.8, 5.2]
          }]
        }
      }
    });
    
    // Wait for processing to complete
    await new Promise(resolve => setTimeout(resolve, 5000));
    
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
        hasHtmlContent: s.content.includes('<!DOCTYPE html'),
        contentLength: s.content.length
      })),
      orchestratorStatus: slideOrchestrator.getStatus()
    };
    
    logger.info('TestCompleteFlow', 'Test completed', result);
    
    return NextResponse.json(result);
  } catch (error) {
    logger.error('TestCompleteFlow', 'Test failed', { error });
    return NextResponse.json({ 
      error: 'Test failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}