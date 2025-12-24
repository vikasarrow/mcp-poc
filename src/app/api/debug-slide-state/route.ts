import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';

export async function GET() {
  const state = appStore.getState();
  const slides = state.currentSlides;
  
  const debugInfo = {
    reportMode: state.reportMode,
    slideCount: slides.length,
    slides: slides.map(slide => ({
      id: slide.id,
      type: slide.type,
      status: slide.status,
      contentLength: slide.content?.length || 0,
      contentPreview: slide.content?.substring(0, 100) + '...',
      data: slide.data
    }))
  };
  
  console.log('[DEBUG-SLIDE-STATE] Current state:', debugInfo);
  
  return NextResponse.json(debugInfo);
}

export async function POST() {
  // Test adding a slide directly
  const testSlide = {
    id: 'debug-test-' + Date.now(),
    type: 'content',
    content: `
      <div class="slide" style="min-height: 600px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 3rem; display: flex; flex-direction: column; justify-content: center;">
        <h1 style="font-size: 3rem; margin-bottom: 2rem;">Debug Test Slide</h1>
        <p style="font-size: 1.5rem;">This is a test slide added directly to the store.</p>
        <p style="font-size: 1rem; opacity: 0.8; margin-top: 2rem;">If you can see this, the slide preview is working!</p>
      </div>
    `,
    data: { test: true },
    status: 'complete' as const
  };
  
  appStore.getState().addSlide(testSlide);
  
  return NextResponse.json({ 
    message: 'Test slide added',
    slideId: testSlide.id,
    currentSlides: appStore.getState().currentSlides.length
  });
}