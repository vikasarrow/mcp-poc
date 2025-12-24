import { NextResponse } from 'next/server';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';

export async function GET() {
  try {
    const status = aiSlideHandler.getStatus();
    
    return NextResponse.json({
      ...status,
      message: 'Slide status retrieved successfully'
    });
  } catch (error) {
    console.error('[SlideStatus API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to get slide status' },
      { status: 500 }
    );
  }
}

export async function POST() {
  return GET();
}