import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { generateUUID } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Add a test slide directly to the store
    const testSlide = {
      id: generateUUID(),
      type: 'title',
      content: `
        <div style="padding: 40px; background: #1e40af; color: white; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center;">
          <h1 style="font-size: 48px; margin-bottom: 20px;">Direct Store Test</h1>
          <p style="font-size: 24px;">This slide was added directly to the store</p>
          <p style="font-size: 18px; margin-top: 40px;">Timestamp: ${new Date().toLocaleTimeString()}</p>
        </div>
      `,
      data: { test: true },
      status: 'complete' as const
    };
    
    appStore.getState().addSlide(testSlide);
    
    // Get current state
    const state = appStore.getState();
    
    return NextResponse.json({
      success: true,
      reportMode: state.reportMode,
      slidesCount: state.currentSlides.length,
      addedSlide: testSlide,
      allSlides: state.currentSlides
    });
    
  } catch (error) {
    return NextResponse.json({ 
      error: 'Test failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}