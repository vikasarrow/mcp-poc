import { NextResponse } from 'next/server';
import { slideGeneratorPrisma } from '@/lib/prisma-slide-generator';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const presentation = await slideGeneratorPrisma.presentation.findUnique({
      where: { id },
      include: {
        _count: {
          select: { slides: true }
        }
      }
    });
    
    if (!presentation) {
      return NextResponse.json({ error: 'Presentation not found' }, { status: 404 });
    }
    
    return NextResponse.json(presentation);
  } catch (error) {
    console.error('Error fetching presentation:', error);
    return NextResponse.json({ error: 'Failed to fetch presentation' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await slideGeneratorPrisma.presentation.delete({
      where: { id }
    });
    
    return NextResponse.json({ message: 'Presentation deleted successfully' });
  } catch (error) {
    console.error('Error deleting presentation:', error);
    return NextResponse.json({ error: 'Failed to delete presentation' }, { status: 500 });
  }
}