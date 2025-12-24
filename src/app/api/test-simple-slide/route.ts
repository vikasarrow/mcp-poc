/**
 * Test Simple Slide Store - Add a test slide directly
 */

import { NextResponse } from 'next/server';
import { addSlide, readSlides } from '@/lib/slides/simple-slide-store';

export async function POST() {
  try {
    console.log('🧪 [TestSimpleSlide] Adding test slide...');
    
    const testSlide = {
      id: `test-slide-${Date.now()}`,
      html: `
        <div style="padding: 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
          <h1 style="font-size: 48px; margin-bottom: 20px; text-align: center;">🎉 Test Slide Works!</h1>
          <p style="font-size: 24px; text-align: center; opacity: 0.9;">This slide was added directly to the simple file store</p>
          <p style="font-size: 18px; margin-top: 40px; opacity: 0.7;">Generated at: ${new Date().toLocaleString()}</p>
          <div style="margin-top: 30px; padding: 20px; background: rgba(255,255,255,0.1); border-radius: 10px;">
            <p style="font-size: 16px;">✅ Simple file store working</p>
            <p style="font-size: 16px;">✅ API endpoint working</p>
            <p style="font-size: 16px;">✅ UI should see this slide!</p>
          </div>
        </div>
      `,
      title: 'Test Slide',
      type: 'test',
      generatedAt: new Date().toISOString()
    };
    
    const result = addSlide(testSlide);
    const currentSlides = readSlides();
    
    console.log('✅ [TestSimpleSlide] Test slide added successfully:', {
      slideId: testSlide.id,
      totalSlides: currentSlides.count
    });
    
    return NextResponse.json({
      success: true,
      message: 'Test slide added successfully',
      slideId: testSlide.id,
      totalSlides: currentSlides.count,
      allSlides: currentSlides.slides.map(s => ({ id: s.id, title: s.title, generatedAt: s.generatedAt }))
    });
  } catch (error) {
    console.error('❌ [TestSimpleSlide] Error adding test slide:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to add test slide'
    }, { status: 500 });
  }
} 