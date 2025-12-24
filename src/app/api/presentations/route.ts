import { NextResponse } from 'next/server';
import { slideGeneratorPrisma } from '@/lib/prisma-slide-generator';

export async function GET() {
  try {
    const presentations = await slideGeneratorPrisma.presentation.findMany({
      include: {
        _count: {
          select: { slides: true }
        },
        slides: {
          where: { slideOrder: 1 },
          select: { htmlContent: true },
          take: 1
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    // Transform to include firstSlide
    const presentationsWithFirstSlide = presentations.map(pres => ({
      ...pres,
      firstSlide: pres.slides[0] || null,
      slides: undefined // Remove slides array from response
    }));
    
    return NextResponse.json(presentationsWithFirstSlide);
  } catch (error) {
    console.error('Error fetching presentations:', error);
    return NextResponse.json({ error: 'Failed to fetch presentations' }, { status: 500 });
  }
}

// For future: DELETE endpoint to remove a presentation
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Missing presentation ID' }, { status: 400 });
    }
    
    // For now, we can't delete from the JSON file
    // This would need to be implemented in simple-slide-store.ts
    return NextResponse.json({ message: 'Delete not implemented yet' }, { status: 501 });
  } catch (error) {
    console.error('Error deleting presentation:', error);
    return NextResponse.json({ error: 'Failed to delete presentation' }, { status: 500 });
  }
}