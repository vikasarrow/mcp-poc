import { NextRequest, NextResponse } from 'next/server';
import { appStore } from '@/app/store';

export async function GET(request: NextRequest) {
  const state = appStore.getState();
  const slides = state.currentSlides;
  
  // Find slides stuck in generating status
  const stuckSlides = slides.filter(s => s.status === 'generating');
  
  console.log('🔧 [FixStuckSlides] Checking for stuck slides:', {
    total: slides.length,
    stuck: stuckSlides.length,
    reportMode: state.reportMode
  });
  
  // Fix each stuck slide
  stuckSlides.forEach(slide => {
    // Check if it has real content (not just loading animation)
    if (slide.content && !slide.content.includes('AI is generating your slide') && slide.content.length > 500) {
      console.log('🔧 [FixStuckSlides] Fixing slide:', slide.id);
      appStore.getState().updateSlide(slide.id, {
        status: 'complete'
      });
    }
  });
  
  // Enable report mode if there are slides
  if (slides.length > 0 && !state.reportMode) {
    appStore.getState().toggleReportMode();
  }
  
  return NextResponse.json({
    fixed: stuckSlides.length,
    total: slides.length,
    reportMode: appStore.getState().reportMode,
    slides: appStore.getState().currentSlides.map(s => ({
      id: s.id,
      status: s.status,
      contentLength: s.content?.length,
      hasLoadingText: s.content?.includes('AI is generating your slide')
    }))
  });
}