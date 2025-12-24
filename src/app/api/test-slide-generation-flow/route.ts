import { NextResponse } from 'next/server';
import { appStore } from '@/app/store';
import { aiSlideHandler } from '@/lib/slides/ai-slide-handler';
import { ToolInvocationInterceptor } from '@/lib/slides/tool-invocation-interceptor';

export async function GET() {
  console.log('🧪 Testing slide generation flow...');
  
  // Step 1: Check initial state
  const initialState = appStore.getState();
  console.log('Initial state:', {
    reportMode: initialState.reportMode,
    slidesCount: initialState.currentSlides.length
  });
  
  // Step 2: Generate a slide using the AI handler
  const slideId = `test-flow-${Date.now()}`;
  const markdown = `# Test Slide Generation Flow

## This is a test slide

- Testing the complete flow
- From tool invocation to UI update
- Should trigger report mode automatically

### Key Features:
1. Automatic report mode activation
2. Slide appears in UI
3. Progress animation during generation`;

  console.log('Generating slide with ID:', slideId);
  
  try {
    // Generate the slide
    const result = await aiSlideHandler.handleSlideRequest({
      slideId,
      markdown
    });
    
    console.log('Slide generation result:', result);
    
    // Step 3: Simulate tool invocation result
    const mockToolInvocation = {
      toolName: 'ai_slide_generator',
      args: { markdown },
      result: {
        content: [{
          type: 'text',
          text: JSON.stringify(result)
        }]
      }
    };
    
    console.log('Processing mock tool invocation...');
    ToolInvocationInterceptor.processToolInvocation(mockToolInvocation);
    
    // Step 4: Check final state
    const finalState = appStore.getState();
    const generatedSlide = finalState.currentSlides.find(s => s.id === slideId);
    
    const response = {
      success: true,
      flow: {
        step1_initialState: {
          reportMode: initialState.reportMode,
          slidesCount: initialState.currentSlides.length
        },
        step2_slideGeneration: {
          slideId,
          result: {
            success: result.success,
            htmlLength: result.htmlLength
          }
        },
        step3_toolInvocation: {
          processed: true,
          mockInvocation: mockToolInvocation.toolName
        },
        step4_finalState: {
          reportMode: finalState.reportMode,
          slidesCount: finalState.currentSlides.length,
          slideFound: !!generatedSlide,
          slideStatus: generatedSlide?.status,
          slideContentLength: generatedSlide?.content?.length
        }
      },
      summary: {
        reportModeEnabled: finalState.reportMode,
        slideAdded: !!generatedSlide,
        slideComplete: generatedSlide?.status === 'complete'
      }
    };
    
    console.log('Test complete:', response);
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('Test failed:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}