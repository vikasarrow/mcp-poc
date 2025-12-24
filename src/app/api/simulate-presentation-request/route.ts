import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { ResponseInterceptor } from "@/lib/slides/response-interceptor";
import { slideDataCollector } from "@/lib/slides/data-collector";
import { slideOrchestrator } from "@/lib/slides/orchestrator";

export async function POST(request: NextRequest) {
  try {
    const { message = "Create a portfolio performance report presentation" } = await request.json();
    
    console.log('[SimulatePresentation] Processing message:', message);
    
    // Clear existing slides
    appStore.getState().clearSlides();
    
    // Check if this is a report request
    const isReportRequest = ResponseInterceptor.checkForReportRequest(message);
    console.log('[SimulatePresentation] Is report request:', isReportRequest);
    
    if (isReportRequest) {
      // Enable report mode
      appStore.getState().mutate({ reportMode: true });
      console.log('[SimulatePresentation] Report mode enabled');
      
      // Extract context
      const context = ResponseInterceptor.extractPresentationContext(message);
      console.log('[SimulatePresentation] Extracted context:', context);
      
      // Start collection
      slideDataCollector.startCollection({
        ...context,
        company: 'Tower360',
        author: 'AI Assistant'
      });
      
      // Start presentation
      slideOrchestrator.startPresentation({
        ...context,
        company: 'Tower360',
        author: 'AI Assistant'
      });
      
      // Simulate adding some slides
      slideOrchestrator.queueSlide({
        type: 'title',
        title: context.title,
        content: {
          subtitle: 'Executive Summary',
          date: new Date().toLocaleDateString()
        }
      });
      
      slideOrchestrator.queueSlide({
        type: 'metrics',
        title: 'Key Performance Indicators',
        content: {
          totalAssets: { value: 42, unit: 'assets' },
          occupancyRate: { value: 94.5, unit: '%' },
          totalRevenue: { value: 5.2, unit: 'M€' },
          avgRentPsm: { value: 12.5, unit: '€/m²' }
        }
      });
      
      // Wait for processing
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
    
    // Get final state
    const state = appStore.getState();
    
    return NextResponse.json({
      success: true,
      isReportRequest,
      reportMode: state.reportMode,
      slidesCount: state.currentSlides.length,
      slides: state.currentSlides.map(s => ({
        id: s.id,
        type: s.type,
        status: s.status,
        hasContent: !!s.content,
        contentLength: s.content?.length || 0
      }))
    });
    
  } catch (error) {
    console.error('[SimulatePresentation] Error:', error);
    return NextResponse.json({ 
      error: 'Simulation failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}