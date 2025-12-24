/**
 * AI Slide Generator Tool
 * This tool is used by the OG AI agent to generate slides using the AI slide agent
 */

import { tool } from "ai";
import { z } from "zod";
import { aiSlideHandler } from "@/lib/slides/ai-slide-handler";
import { generateUUID } from "@/lib/utils";

export const aiSlideGeneratorTool = tool({
  description: `Generate a beautiful presentation slide using an autonomous AI agent.
  
This tool sends markdown content to a completely autonomous AI agent that:
- Analyzes the markdown content automatically
- Determines the best slide type and layout
- Creates stunning HTML with modern design
- Returns ready-to-display HTML

IMPORTANT: 
- Just provide comprehensive markdown content for ONE slide
- Include ALL data, metrics, tables, or content in the markdown
- The AI agent will handle EVERYTHING else autonomously
- No need to specify slide type or styling - the AI decides`,
  
  parameters: z.object({
    markdown: z.string().describe('Complete markdown content for one slide - include all data, formatting, headers, lists, tables, etc. The AI will analyze and design everything')
  }),
  
  execute: async ({ markdown }) => {
    console.log('[AISlideGeneratorTool] 🎯 TOOL CALLED! Generating slide with autonomous AI', {
      markdownLength: markdown.length,
      markdownPreview: markdown.substring(0, 100) + '...'
    });

    const slideId = `ai-slide-${generateUUID()}`;
    
    // Log for debugging (works both server and client side)
    console.log('[AISlideGeneratorTool] 📌 Slide generation details:', {
      slideId,
      markdownLength: markdown.length,
      timestamp: new Date().toISOString(),
      environment: typeof window !== 'undefined' ? 'client' : 'server'
    });

    try {
      // Enable report mode if not already enabled
      console.log('[AISlideGeneratorTool] 🔧 Enabling report mode...');
      aiSlideHandler.enableReportMode();

      // Handle the slide request - only markdown needed
      console.log('[AISlideGeneratorTool] 🚀 Calling handleSlideRequest...');
      const result = await aiSlideHandler.handleSlideRequest({
        slideId,
        markdown
      });

      console.log('[AISlideGeneratorTool] Slide generated successfully', {
        slideId,
        success: result.success,
        detectedType: result.metadata?.detectedType
      });

      return {
        success: true,
        slideId,
        message: `AI autonomously generated ${result.metadata?.detectedType || 'slide'} successfully${result.htmlLength ? ` (${result.htmlLength} chars of HTML)` : ''}`,
        preview: result.preview,
        metadata: result.metadata,
        htmlLength: result.htmlLength
      };
    } catch (error) {
      console.error('[AISlideGeneratorTool] Failed to generate slide', error);
      
      return {
        success: false,
        slideId,
        error: error instanceof Error ? error.message : 'Failed to generate slide',
        message: `Failed to generate slide`
      };
    }
  }
});