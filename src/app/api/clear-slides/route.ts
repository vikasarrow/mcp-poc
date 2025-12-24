import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { logger } from "@/lib/slides/debug-logger";
import { clearSlides } from "@/lib/slides/simple-slide-store";

export async function POST(request: NextRequest) {
  try {
    logger.info('ClearSlides', 'Clearing all slides from both stores');
    
    // Clear slides from both stores
    appStore.getState().clearSlides();
    const simpleStoreResult = clearSlides();
    
    // Disable report mode
    appStore.getState().mutate({ reportMode: false });
    
    const state = appStore.getState();
    
    logger.info('ClearSlides', 'Slides cleared', {
      reportMode: state.reportMode,
      complexStoreSlidesCount: state.currentSlides.length,
      simpleStoreSlidesCount: simpleStoreResult.count
    });
    
    return NextResponse.json({ 
      success: true,
      reportMode: state.reportMode,
      complexStoreSlidesCount: state.currentSlides.length,
      simpleStoreSlidesCount: simpleStoreResult.count,
      message: 'All slides cleared from both stores'
    });
  } catch (error) {
    logger.error('ClearSlides', 'Failed to clear slides', { error });
    return NextResponse.json({ 
      error: 'Failed to clear slides',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}