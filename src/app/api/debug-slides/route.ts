import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';

export async function GET() {
  const state = appStore.getState();
  const handlerStatus = aiSlideHandler.getStatus();
  
  console.log('[DEBUG] Store state:', {
    reportMode: state.reportMode,
    slidesCount: state.currentSlides.length,
    slides: state.currentSlides
  });
  
  console.log('[DEBUG] Handler status:', handlerStatus);
  
  // Force enable report mode for testing
  if (!state.reportMode) {
    console.log('[DEBUG] Enabling report mode...');
    appStore.getState().mutate({ reportMode: true });
  }
  
  // Test adding a slide
  const testSlideId = 'debug-test-' + Date.now();
  console.log('[DEBUG] Adding test slide:', testSlideId);
  
  appStore.getState().addSlide({
    id: testSlideId,
    type: 'content',
    content: '<div class="slide" style="padding: 2rem; text-align: center;"><h1>Debug Test Slide</h1><p>If you see this, the UI is working!</p></div>',
    data: {},
    status: 'complete'
  });
  
  return NextResponse.json({
    before: {
      reportMode: state.reportMode,
      slidesCount: state.currentSlides.length
    },
    after: {
      reportMode: appStore.getState().reportMode,
      slidesCount: appStore.getState().currentSlides.length,
      slides: appStore.getState().currentSlides
    },
    handlerStatus
  });
}