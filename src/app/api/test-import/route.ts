import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('[TestImport] Testing dynamic import of ai-slide-handler...');
    
    // Test the dynamic import
    const module = await import('@/lib/slides/ai-slide-handler');
    console.log('[TestImport] Module imported:', Object.keys(module));
    
    // Check if aiSlideHandler exists
    const { aiSlideHandler } = module;
    console.log('[TestImport] aiSlideHandler exists:', !!aiSlideHandler);
    console.log('[TestImport] aiSlideHandler type:', typeof aiSlideHandler);
    console.log('[TestImport] aiSlideHandler methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(aiSlideHandler)));
    
    return NextResponse.json({
      success: true,
      moduleKeys: Object.keys(module),
      hasAiSlideHandler: !!aiSlideHandler,
      aiSlideHandlerType: typeof aiSlideHandler,
      methods: Object.getOwnPropertyNames(Object.getPrototypeOf(aiSlideHandler))
    });
  } catch (error) {
    console.error('[TestImport] Import error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}