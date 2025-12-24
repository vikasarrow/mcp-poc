import { NextRequest, NextResponse } from 'next/server';
import { readSlides, writeSlides } from '@/lib/slides/simple-slide-store';

export async function GET(request: NextRequest) {
  try {
    // Read current slides
    const data = readSlides();
    
    // Filter out test slides
    const filteredSlides = data.slides.filter(slide => 
      !slide.id.includes('test') && 
      slide.title !== 'Test Slide'
    );
    
    // Write back filtered slides
    const updated = writeSlides({
      slides: filteredSlides,
      lastUpdated: new Date().toISOString(),
      count: filteredSlides.length
    });
    
    return NextResponse.json({
      success: true,
      message: 'Test slides removed',
      removedCount: data.slides.length - filteredSlides.length,
      remainingCount: filteredSlides.length
    });
  } catch (error) {
    console.error('Error clearing test slides:', error);
    return NextResponse.json({ error: 'Failed to clear test slides' }, { status: 500 });
  }
}