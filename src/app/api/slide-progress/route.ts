import { NextRequest, NextResponse } from 'next/server';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';

export async function POST(request: NextRequest) {
  try {
    const { slideId, progress, message, htmlLength } = await request.json();
    
    console.log('[SlideProgress API] Received progress update:', {
      slideId,
      progress,
      message,
      htmlLength
    });
    
    // Update the slide progress in the UI
    aiSlideHandler.updateProgress(slideId, progress, message, htmlLength);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[SlideProgress API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to update slide progress' },
      { status: 500 }
    );
  }
}