import { NextRequest, NextResponse } from 'next/server';
import { slideMonitor } from '@/lib/slides/slide-monitor';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slideId, html, metadata } = body;
    
    console.log('📨 [API] Slide update request:', {
      slideId,
      htmlLength: html?.length || 0,
      metadata
    });
    
    if (!slideId || !html) {
      return NextResponse.json(
        { error: 'Missing slideId or html' },
        { status: 400 }
      );
    }
    
    // Update the slide in the store
    slideMonitor.updateSlideContent(slideId, html, metadata);
    
    return NextResponse.json({
      success: true,
      message: 'Slide updated successfully',
      slideId
    });
  } catch (error) {
    console.error('❌ [API] Slide update error:', error);
    return NextResponse.json(
      { error: 'Failed to update slide' },
      { status: 500 }
    );
  }
}

// Also support GET for testing
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const action = searchParams.get('action');
  
  if (action === 'test') {
    // Add a test slide
    const testHtml = `
      <div class="slide bg-gradient-to-br from-green-500 to-blue-600 p-8 min-h-screen flex items-center justify-center text-white">
        <div class="text-center">
          <h1 class="text-5xl font-bold mb-4">✅ Test Slide</h1>
          <p class="text-xl mb-2">This is a test slide added via API</p>
          <p class="text-lg opacity-80">Generated at: ${new Date().toLocaleTimeString()}</p>
        </div>
      </div>
    `;
    
    const slideId = slideMonitor.addTestSlide(testHtml, {
      type: 'test',
      source: 'api-test'
    });
    
    return NextResponse.json({
      success: true,
      message: 'Test slide added',
      slideId
    });
  }
  
  return NextResponse.json({
    message: 'Slide update API',
    usage: {
      POST: 'Send { slideId, html, metadata } to update a slide',
      GET: 'Use ?action=test to add a test slide'
    }
  });
}