import { tool } from "ai";
import { z } from "zod";

export const slideGeneratorTools = {

  ai_slide_generator: tool({
    description: `Generate a beautiful HTML slide using AI from markdown content.
    
⚠️ CRITICAL: presentationId is ABSOLUTELY REQUIRED! ⚠️

YOU CANNOT CALL THIS TOOL WITHOUT A presentationId!

If you don't have a presentationId yet:
1. STOP! Do not call this tool!
2. Call slide-generator_init_presentation FIRST
3. Get the presentationId from the response
4. THEN call this tool WITH that presentationId

REQUIRED PARAMETERS:
- presentationId: MANDATORY - The exact UUID from init_presentation (NOT optional!)
- markdown: REQUIRED - Your slide content in markdown format`,
    parameters: z.object({
      markdown: z.string().describe('Raw markdown content for the slide'),
      presentationId: z.string().describe('REQUIRED - The presentation ID from init_presentation (for grouping and design consistency)'),
      slideId: z.string().optional().describe('Unique identifier for this slide (auto-generated if not provided)')
    }),
    execute: async ({ slideId, markdown, presentationId }) => {
      console.log('🚀 [SlideGeneratorTool] EXECUTE CALLED! ai_slide_generator with:', {
        hasSlideId: !!slideId,
        markdownLength: markdown.length,
        presentationId: presentationId?.substring(0, 20) + '...'
      });
      
      // CRITICAL: Validate presentationId is provided and valid
      if (!presentationId || presentationId === 'MISSING' || presentationId.includes('MISSING')) {
        console.error('❌ [SlideGeneratorTool] INVALID presentationId!', presentationId);
        return {
          success: false,
          error: 'MISSING_PRESENTATION_ID',
          message: 'CRITICAL: presentationId is REQUIRED. You MUST call slide-generator_init_presentation first.',
          receivedId: presentationId,
          requiredWorkflow: {
            step1: 'FIRST: Call slide-generator_init_presentation({ title: "Your Title" })',
            step2: 'SECOND: Use the returned presentationId in this tool',
            step3: 'THIRD: Export with slide-generator_export_deck({ slideIds: [...] })'
          }
        };
      }
      
      // Log to verify we're in the right function
      console.log('🔍 [SlideGeneratorTool] This is our wrapper function, not the MCP tool!');
      
      try {
        console.log('📍 [SlideGeneratorTool] Step 1: Starting try block');
        
        // Import the AI slide handler
        console.log('📍 [SlideGeneratorTool] Step 2: About to import ai-slide-handler');
        const { aiSlideHandler } = await import('@/lib/slides/ai-slide-handler');
        console.log('📍 [SlideGeneratorTool] Step 3: Import successful, aiSlideHandler:', !!aiSlideHandler);
        
        // Use provided slideId or generate a unique one
        const finalSlideId = slideId || `ai-slide-${crypto.randomUUID()}`;
        console.log('📍 [SlideGeneratorTool] Step 4: Using slideId:', finalSlideId);
        
        // Call the AI slide handler
        console.log('📍 [SlideGeneratorTool] Step 5: About to call handleSlideRequest');
        const result = await aiSlideHandler.handleSlideRequest({
          slideId: finalSlideId,
          markdown,
          presentationId
        });
        console.log('📍 [SlideGeneratorTool] Step 6: handleSlideRequest returned:', result);
        
        console.log('[SlideGeneratorTool] AI slide generation result:', {
          success: result.success,
          htmlLength: result.html?.length,
          metadata: result.metadata,
          presentationId
        });
        
        // Final check: Verify slide is in store
        const { appStore } = await import('@/app/store');
        const finalState = appStore.getState();
        const slideInStore = finalState.currentSlides.find(s => s.id === result.slideId);
        console.log('✅ [SlideGeneratorTool] Final check - slide in store:', {
          slideId: result.slideId,
          found: !!slideInStore,
          status: slideInStore?.status,
          totalSlides: finalState.currentSlides.length,
          presentationId
        });
        
        return {
          success: true,
          slideId: result.slideId,
          presentationId,
          message: `AI generated slide successfully (${result.htmlLength || 0} characters of HTML)`,
          preview: result.preview,
          metadata: result.metadata,
          htmlLength: result.htmlLength
        };
      } catch (error) {
        console.error('[SlideGeneratorTool] Error in ai_slide_generator:', error);
        throw error;
      }
    }
  })
};