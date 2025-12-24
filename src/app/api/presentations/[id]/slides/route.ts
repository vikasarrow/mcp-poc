import { NextResponse } from 'next/server';
import { slideGeneratorPrisma } from '@/lib/prisma-slide-generator';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const slides = await slideGeneratorPrisma.slide.findMany({
      where: { presentationId: id },
      orderBy: { slideOrder: 'asc' }
    });
    
    // Transform to match the expected format
    const transformedSlides = slides.map((slide) => ({
      id: slide.id,
      presentationId: slide.presentationId,
      slideNumber: slide.slideOrder,
      title: slide.metadata?.title || `Slide ${slide.slideOrder}`,
      content: slide.htmlContent,
      type: slide.metadata?.type || 'content',
      createdAt: slide.createdAt.toISOString(),
      updatedAt: slide.updatedAt.toISOString()
    }));
    
    return NextResponse.json(transformedSlides);
  } catch (error) {
    console.error('Error fetching slides:', error);
    return NextResponse.json({ error: 'Failed to fetch slides' }, { status: 500 });
  }
}