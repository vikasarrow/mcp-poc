import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';

export async function POST() {
  // Enable report mode
  appStore.getState().mutate({ reportMode: true });
  
  // Clear existing slides
  appStore.getState().clearSlides();
  
  // Add a simple test slide with inline styles
  const simpleTestSlide = {
    id: 'render-test-simple-' + Date.now(),
    type: 'content',
    content: `<div style="width: 100%; height: 100%; background-color: #4a5568; color: white; padding: 40px; box-sizing: border-box;">
      <h1 style="font-size: 48px; margin-bottom: 24px;">Simple Test Slide</h1>
      <p style="font-size: 24px;">If you can see this with a gray background and white text, basic rendering works!</p>
    </div>`,
    data: {},
    status: 'complete' as const
  };
  
  // Add a more complex test slide
  const complexTestSlide = {
    id: 'render-test-complex-' + Date.now(),
    type: 'content',
    content: `
      <div class="slide" style="width: 100%; height: 100%; min-height: 600px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 60px; display: flex; flex-direction: column; justify-content: center; align-items: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; box-sizing: border-box;">
        <h1 style="font-size: 72px; font-weight: 700; margin-bottom: 32px; text-align: center; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);">Complex Test Slide</h1>
        <p style="font-size: 28px; margin-bottom: 24px; text-align: center; max-width: 800px; line-height: 1.5;">This slide has a gradient background, shadows, and modern styling.</p>
        <div style="display: flex; gap: 24px; margin-top: 40px;">
          <div style="background: rgba(255,255,255,0.2); padding: 24px; border-radius: 12px; backdrop-filter: blur(10px);">
            <h3 style="font-size: 20px; margin-bottom: 12px;">Feature 1</h3>
            <p style="font-size: 16px;">Glassmorphism effect</p>
          </div>
          <div style="background: rgba(255,255,255,0.2); padding: 24px; border-radius: 12px; backdrop-filter: blur(10px);">
            <h3 style="font-size: 20px; margin-bottom: 12px;">Feature 2</h3>
            <p style="font-size: 16px;">Modern gradients</p>
          </div>
        </div>
      </div>
    `,
    data: {},
    status: 'complete' as const
  };
  
  appStore.getState().addSlide(simpleTestSlide);
  appStore.getState().addSlide(complexTestSlide);
  
  return NextResponse.json({
    message: 'Test slides added',
    reportMode: appStore.getState().reportMode,
    slides: appStore.getState().currentSlides.map(s => ({
      id: s.id,
      status: s.status,
      contentLength: s.content?.length
    }))
  });
}