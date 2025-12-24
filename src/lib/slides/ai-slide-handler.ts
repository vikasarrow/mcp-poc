/**
 * AI Slide Handler - Manages AI-generated slides in the UI
 * This handles the integration between MCP AI slide generation and the UI
 */

import { appStore } from "@/app/store";
import { generateUUID } from "@/lib/utils";
import { addSlide, addSlideWithPresentation, SimpleSlide } from "./simple-slide-store";

// Client-side logging
function log(level: string, message: string, data?: any) {
  const timestamp = new Date().toISOString();
  console.log(`[AISlideHandler] [${timestamp}] [${level}] ${message}`, data || '');
  
  // Send log to server for persistent storage
  if (typeof window !== 'undefined') {
    fetch('/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp,
        level,
        component: 'AISlideHandler',
        message,
        data
      })
    }).catch(() => {});
  }
}

export interface AISlideRequest {
  slideId: string;
  markdown: string;
  presentationId?: string;
}

export class AISlideHandler {
  private static instance: AISlideHandler;
  private activeRequests = new Map<string, boolean>();

  private constructor() {
    log('INFO', 'AISlideHandler initialized');
  }

  static getInstance(): AISlideHandler {
    if (!AISlideHandler.instance) {
      AISlideHandler.instance = new AISlideHandler();
    }
    return AISlideHandler.instance;
  }

  /**
   * Handle an AI slide generation request
   * This is called when the OG AI wants to generate a slide
   */
  async handleSlideRequest(request: AISlideRequest): Promise<any> {
    log('INFO', 'Handling slide request', {
      slideId: request.slideId,
      markdownLength: request.markdown.length
    });

    // Check if report mode is enabled
    const state = appStore.getState();
    if (!state.reportMode) {
      log('WARN', 'Report mode not enabled, enabling it now');
      appStore.getState().mutate({ reportMode: true });
      
      // Force a small delay to ensure UI updates
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Log to console for visibility
    console.log('🎨 [AISlideHandler] SLIDE GENERATION STARTING!', {
      slideId: request.slideId,
      reportMode: appStore.getState().reportMode,
      currentSlides: appStore.getState().currentSlides.length
    });

    // Add slide to store with generating status and progress info
    const slideEntry = {
      id: request.slideId,
      type: 'generating', // Will be determined by AI
      content: `
        <div class="slide generating-slide" style="min-height: 600px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
          <div style="text-align: center; padding: 2rem;">
            <div class="spinner" style="margin: 0 auto 2rem; width: 60px; height: 60px; border: 4px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">🤖 AI is generating your slide...</h2>
            <p style="font-size: 1rem; opacity: 0.9; margin-bottom: 1.5rem;">Analyzing markdown and creating beautiful HTML</p>
            <div class="progress-bar" style="width: 300px; height: 8px; background: rgba(255,255,255,0.2); border-radius: 4px; margin: 0 auto 1rem; overflow: hidden;">
              <div class="progress-fill" style="width: 0%; height: 100%; background: white; border-radius: 4px; transition: width 0.3s ease;"></div>
            </div>
            <p class="progress-text" style="font-size: 0.875rem; opacity: 0.8;">Starting generation...</p>
            <p class="markdown-info" style="font-size: 0.75rem; opacity: 0.6; margin-top: 1rem;">Markdown length: ${request.markdown.length} characters</p>
          </div>
          <style>
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          </style>
        </div>
      `, // Generating animation
      data: {
        markdown: request.markdown,
        progress: 0,
        status: 'Starting AI generation...'
      },
      status: 'generating' as const
    };

    // Add to both the complex store AND the simple file store
    appStore.getState().addSlide(slideEntry);
    
    // CRITICAL: Also add to simple file store (the one that actually works!)
    addSlide({
      id: request.slideId,
      html: slideEntry.content,
      title: 'Generating...',
      type: slideEntry.type,
      generatedAt: new Date().toISOString()
    });
    
    log('INFO', 'Slide added to BOTH stores with generating status', { slideId: request.slideId });

    // Mark request as active
    this.activeRequests.set(request.slideId, true);

    // Start progress polling
    let progressInterval: NodeJS.Timeout | null = null;
    let lastProgress = 0;
    
    progressInterval = setInterval(async () => {
      // Simulate progress updates (in real implementation, get from MCP)
      lastProgress = Math.min(lastProgress + 10, 90);
      this.updateProgress(
        request.slideId, 
        lastProgress, 
        `Processing... ${lastProgress}%`
      );
    }, 500);

    try {
      // Call the MCP AI tool
      const baseUrl = typeof window !== 'undefined' ? '' : 'http://localhost:3000';
      console.log('🌐 [AISlideHandler] Calling MCP tool at:', `${baseUrl}/api/mcp-tool`);
      
      // Fetch AI configuration
      let aiConfig = null;
      try {
        const configResponse = await fetch(`${baseUrl}/api/slide-agent-config`);
        if (configResponse.ok) {
          const configData = await configResponse.json();
          aiConfig = configData.config;
          console.log('🎯 [AISlideHandler] Using AI config:', aiConfig);
        }
      } catch (configError) {
        console.warn('⚠️ [AISlideHandler] Could not fetch AI config, using defaults');
      }
      
      const requestBody = {
        server: 'slide-generator',
        tool: 'generate_slide_ai',
        arguments: {
          slideId: request.slideId,
          markdown: request.markdown,
          presentationId: request.presentationId,
          ...(aiConfig && { aiConfig })
        }
      };
      
      console.log('📤 [AISlideHandler] MCP Request:', requestBody);
      
      const response = await fetch(`${baseUrl}/api/mcp-tool`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ [AISlideHandler] MCP tool call failed:', {
          status: response.status,
          statusText: response.statusText,
          error: errorText
        });
        throw new Error(`MCP tool call failed: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const result = await response.json();
      
      console.log('📥 [AISlideHandler] MCP Response:', {
        slideId: request.slideId,
        hasContent: !!result.content,
        contentLength: result.content?.[0]?.text?.length || 0,
        raw: result
      });
      
      log('INFO', 'MCP AI tool response received', {
        slideId: request.slideId,
        success: result.content?.[0]?.text ? 'true' : 'false',
        contentLength: result.content?.[0]?.text?.length || 0
      });

      // Parse the MCP response
      if (result.content && Array.isArray(result.content) && result.content[0]?.text) {
        let parsedResult;
        try {
          parsedResult = JSON.parse(result.content[0].text);
        } catch (parseError) {
          console.error('❌ [AISlideHandler] Failed to parse MCP response:', {
            error: parseError,
            responseText: result.content[0].text
          });
          throw new Error(`Failed to parse MCP response: ${parseError}`);
        }
        
        if (parsedResult.success && parsedResult.html) {
          // Clear progress interval
          if (progressInterval) {
            clearInterval(progressInterval);
          }
          
          // Show final progress with HTML length
          this.updateProgress(
            request.slideId,
            100,
            `Generation complete! HTML: ${parsedResult.html.length} characters`,
            parsedResult.html.length
          );
          
          // Wait a moment to show completion, then update with actual HTML
          setTimeout(() => {
            console.log('🔄 [AISlideHandler] Updating slide with HTML:', {
              slideId: request.slideId,
              htmlLength: parsedResult.html.length,
              htmlPreview: parsedResult.html.substring(0, 200) + '...',
              beforeUpdate: appStore.getState().currentSlides.find(s => s.id === request.slideId)
            });
            
            // Update the complex store
            appStore.getState().updateSlide(request.slideId, {
              content: parsedResult.html,
              type: parsedResult.metadata?.detectedType || 'content',
              status: 'complete'
            });
            
            // CRITICAL: Update the simple file store with final HTML (the one that actually works!)
            const slideData = {
              id: request.slideId,
              html: parsedResult.html,
              title: parsedResult.metadata?.title || 'Generated Slide',
              type: parsedResult.metadata?.detectedType || 'content',
              generatedAt: new Date().toISOString(),
              presentationId: request.presentationId || parsedResult.presentationId
            };
            
            if (slideData.presentationId) {
              addSlideWithPresentation(slideData, slideData.presentationId);
            } else {
              addSlide(slideData);
            }
            
            console.log('✅ [AISlideHandler] Slide updated in BOTH stores, current state:', {
              slideId: request.slideId,
              afterUpdate: appStore.getState().currentSlides.find(s => s.id === request.slideId),
              allSlides: appStore.getState().currentSlides.map(s => ({ id: s.id, status: s.status, contentLength: s.content?.length }))
            });
          }, 1000);
          
          log('INFO', 'Slide generation completed', {
            slideId: request.slideId,
            htmlLength: parsedResult.html.length,
            detectedType: parsedResult.metadata?.detectedType
          });

          // Add HTML length to the response
          parsedResult.htmlLength = parsedResult.html.length;
          return parsedResult;
        } else {
          console.error('❌ [AISlideHandler] Parsed result indicates failure:', parsedResult);
          throw new Error(parsedResult.error || parsedResult.message || 'AI slide generation failed');
        }
      } else {
        console.error('❌ [AISlideHandler] Invalid MCP response format:', {
          hasContent: !!result.content,
          isArray: Array.isArray(result.content),
          firstItem: result.content?.[0],
          fullResponse: result
        });
        throw new Error('Invalid MCP response format');
      }
    } catch (error) {
      // Clear progress interval
      if (progressInterval) {
        clearInterval(progressInterval);
      }
      
      log('ERROR', 'Slide generation failed', {
        slideId: request.slideId,
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      // Update slide with error status
      appStore.getState().updateSlide(request.slideId, {
        content: `<div class="slide error" style="min-height: 600px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%); color: white; text-align: center; padding: 2rem;">
          <div>
            <h2 style="font-size: 2rem; margin-bottom: 1rem;">❌ Slide Generation Failed</h2>
            <p style="font-size: 1.2rem; opacity: 0.9;">${error instanceof Error ? error.message : 'Unknown error'}</p>
          </div>
        </div>`,
        status: 'complete'
      });

      throw error;
    } finally {
      // Clear progress interval if still running
      if (progressInterval) {
        clearInterval(progressInterval);
      }
      this.activeRequests.delete(request.slideId);
    }
  }

  /**
   * Check if a slide is currently being generated
   */
  isGenerating(slideId: string): boolean {
    return this.activeRequests.has(slideId);
  }

  /**
   * Get the status of all slide generation
   */
  getStatus() {
    const state = appStore.getState();
    return {
      reportMode: state.reportMode,
      totalSlides: state.currentSlides.length,
      generatingSlides: Array.from(this.activeRequests.keys()),
      slides: state.currentSlides.map(s => ({
        id: s.id,
        type: s.type,
        status: s.status,
        hasContent: !!s.content
      }))
    };
  }

  /**
   * Clear all slides and reset
   */
  clearSlides() {
    log('INFO', 'Clearing all slides');
    appStore.getState().clearSlides();
    this.activeRequests.clear();
  }

  /**
   * Enable report mode to show slide preview
   */
  enableReportMode() {
    log('INFO', 'Enabling report mode');
    appStore.getState().mutate({ reportMode: true });
  }

  /**
   * Update slide progress during generation
   */
  updateProgress(slideId: string, progress: number, message: string, htmlLength?: number) {
    const progressHtml = `
      <div class="slide generating-slide" style="min-height: 600px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
        <div style="text-align: center; padding: 2rem;">
          <div class="spinner" style="margin: 0 auto 2rem; width: 60px; height: 60px; border: 4px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
          <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">🤖 AI is generating your slide...</h2>
          <p style="font-size: 1rem; opacity: 0.9; margin-bottom: 1.5rem;">Analyzing markdown and creating beautiful HTML</p>
          <div class="progress-bar" style="width: 300px; height: 8px; background: rgba(255,255,255,0.2); border-radius: 4px; margin: 0 auto 1rem; overflow: hidden;">
            <div class="progress-fill" style="width: ${progress}%; height: 100%; background: white; border-radius: 4px; transition: width 0.3s ease;"></div>
          </div>
          <p class="progress-text" style="font-size: 0.875rem; opacity: 0.8;">${message}</p>
          ${htmlLength ? `<p class="html-info" style="font-size: 0.75rem; opacity: 0.6; margin-top: 0.5rem;">Generated HTML: ${htmlLength} characters</p>` : ''}
        </div>
        <style>
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        </style>
      </div>
    `;

    appStore.getState().updateSlide(slideId, {
      content: progressHtml,
      data: {
        progress,
        status: message,
        htmlLength
      }
    });
  }
}

// Export singleton instance
export const aiSlideHandler = AISlideHandler.getInstance();