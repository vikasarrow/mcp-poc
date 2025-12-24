/**
 * Tool Invocation Interceptor
 * Intercepts tool invocation results to trigger UI updates
 */

import { appStore } from "@/app/store";
import { logger } from "./debug-logger";
import { slideMonitor } from "./slide-monitor";

export class ToolInvocationInterceptor {
  // Track processed slide IDs to prevent duplicates
  private static processedSlides = new Set<string>();
  // Track processed tool calls to prevent duplicate placeholders
  private static processedToolCalls = new Set<string>();
  // Track processed messages to prevent re-processing
  private static processedMessages = new Set<string>();
  
  /**
   * Clear all tracking sets (call when starting new conversation)
   */
  static clearTracking() {
    this.processedSlides.clear();
    this.processedToolCalls.clear();
    this.processedMessages.clear();
    logger.info('ToolInvocationInterceptor', 'Cleared tracking sets');
  }
  
  /**
   * Process tool invocation parts from messages to detect slide generation
   */
  static processToolInvocation(toolInvocation: any) {
    if (!toolInvocation) return;
    
    // Add debug logging
    logger.info('ToolInvocationInterceptor', 'processToolInvocation called', {
      toolName: toolInvocation.toolName,
      toolCallId: toolInvocation.toolCallId,
      hasResult: !!toolInvocation.result,
      processedToolCallsSize: this.processedToolCalls.size
    });

    const toolName = toolInvocation.toolName;
    const result = toolInvocation.result;

    logger.info('ToolInvocationInterceptor', 'Processing tool invocation', {
      toolName,
      hasResult: !!result,
      resultContent: result?.content?.[0]
    });

    // Check for presentation initialization
    if (toolName === 'slide-generator_init_presentation') {
      logger.info('ToolInvocationInterceptor', 'Detected presentation initialization');
      
      let parsedResult: any = null;
      
      if (result?.content?.[0]?.text) {
        try {
          parsedResult = JSON.parse(result.content[0].text);
        } catch (e) {
          logger.error('ToolInvocationInterceptor', 'Failed to parse init_presentation result', { error: e });
        }
      }
      
      if (parsedResult?.success && parsedResult?.presentationId) {
        // Auto-enable report mode when a presentation is initialized
        const currentReportMode = appStore.getState().reportMode;
        if (!currentReportMode) {
          logger.info('ToolInvocationInterceptor', 'Auto-enabling report mode for presentation');
          // Defer state update to avoid React error
          setTimeout(() => {
            appStore.getState().toggleReportMode();
          }, 0);
        }
        
        // Set the current presentation context
        fetch('/api/slides', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'setPresentation',
            presentationId: parsedResult.presentationId,
            title: parsedResult.title
          })
        }).then(response => {
          if (response.ok) {
            logger.info('ToolInvocationInterceptor', 'Set current presentation context', {
              presentationId: parsedResult.presentationId,
              title: parsedResult.title
            });
          }
        }).catch(error => {
          logger.error('ToolInvocationInterceptor', 'Failed to set presentation context', { error });
        });
      }
    }
    
    // Check if this is our slide generator tool
    // Log all tool names to debug
    logger.info('ToolInvocationInterceptor', 'Tool name check', { 
      toolName, 
      isSlideGenerator: toolName === 'ai_slide_generator' || toolName === 'slide-generator_generate_slide_ai' || toolName?.includes('generate_slide_ai'),
      includes: toolName?.includes('slide')
    });
    
    if (toolName === 'slide-generator_generate_slide_ai') {
      logger.info('ToolInvocationInterceptor', 'Detected slide generator tool invocation');
      
      // Log the tool invocation details
      logger.info('ToolInvocationInterceptor', 'Processing slide generator invocation', {
        hasResult: !!result,
        toolCallId: toolInvocation.toolCallId,
        args: toolInvocation.args
      });
      
      // Check if this is a pending invocation (no result yet)
      if (!result && toolInvocation.toolCallId) {
        // Check if we've already processed this tool call
        if (this.processedToolCalls.has(toolInvocation.toolCallId)) {
          logger.info('ToolInvocationInterceptor', 'Tool call already processed, skipping placeholder', {
            toolCallId: toolInvocation.toolCallId
          });
          return;
        }
        
        // Mark as processed
        this.processedToolCalls.add(toolInvocation.toolCallId);
        
        logger.info('ToolInvocationInterceptor', 'Slide generation started - creating placeholder', {
          toolCallId: toolInvocation.toolCallId,
          toolCallIdType: typeof toolInvocation.toolCallId,
          toolCallIdValue: JSON.stringify(toolInvocation.toolCallId)
        });
        
        // Extract presentation ID from args
        const presentationId = toolInvocation.args?.presentationId;
        
        // Create a placeholder slide immediately
        const placeholderId = `placeholder-${toolInvocation.toolCallId}`;
        const placeholderSlide = {
          id: placeholderId,
          html: `<div class="slide" style="width: 1920px; height: 1080px; background: #f3f4f6; display: flex; align-items: center; justify-content: center; position: relative;">
            <div style="text-align: center;">
              <div class="loader" style="margin: 0 auto 40px;">
                <style>
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                  .loader {
                    width: 60px;
                    height: 60px;
                    border: 6px solid #e5e7eb;
                    border-top-color: #3b82f6;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                  }
                </style>
              </div>
              <h2 style="font-size: 36px; color: #6b7280; margin-bottom: 16px;">Generating Slide...</h2>
              <p style="font-size: 24px; color: #9ca3af;">AI is creating your beautiful slide</p>
            </div>
          </div>`,
          title: 'Generating...',
          type: 'loading',
          generatedAt: new Date().toISOString(),
          presentationId: presentationId,
          isPlaceholder: true,
          toolCallId: toolInvocation.toolCallId
        };
        
        logger.info('ToolInvocationInterceptor', 'Creating placeholder slide object', {
          placeholderId,
          toolCallId: placeholderSlide.toolCallId,
          toolCallIdType: typeof placeholderSlide.toolCallId,
          toolCallIdValue: JSON.stringify(placeholderSlide.toolCallId)
        });
        
        // Add placeholder to the store immediately
        fetch('/api/slides', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placeholderSlide)
        }).then(response => {
          if (response.ok) {
            logger.info('ToolInvocationInterceptor', 'Added placeholder slide', {
              placeholderId,
              toolCallId: toolInvocation.toolCallId
            });
          }
        }).catch(error => {
          logger.error('ToolInvocationInterceptor', 'Failed to add placeholder slide', { error });
        });
        
        return; // Exit early for pending invocations
      }
      
      // Parse the result to get slideId
      // The result can be in different formats depending on the tool
      let parsedResult: any = null;
      
      if (result?.content?.[0]?.text) {
        // Format 1: MCP standard format with content array
        try {
          parsedResult = JSON.parse(result.content[0].text);
        } catch (e) {
          logger.error('ToolInvocationInterceptor', 'Failed to parse content[0].text', { error: e });
        }
      } else if (result && typeof result === 'object') {
        // Format 2: Direct result object (as shown in the logs)
        parsedResult = result;
      }
      
      if (parsedResult?.success && parsedResult?.slideId) {
        // Check if we've already processed this slide
        if (this.processedSlides.has(parsedResult.slideId)) {
          logger.info('ToolInvocationInterceptor', 'Slide already processed, skipping', {
            slideId: parsedResult.slideId
          });
          return;
        }
        
        // Mark as processed
        this.processedSlides.add(parsedResult.slideId);
        
        logger.info('ToolInvocationInterceptor', 'Slide generation successful', {
          slideId: parsedResult.slideId,
          htmlLength: parsedResult.htmlLength
        });

        // ALSO write to simple file store for new UI via API
        if (parsedResult.html) {
          try {
            logger.info('ToolInvocationInterceptor', 'About to add real slide (will replace placeholder)', {
              toolCallId: toolInvocation.toolCallId,
              slideId: parsedResult.slideId
            });
            
            // Add a small delay to prevent race conditions
            setTimeout(() => {
              // Add the real slide - addSlideWithPresentation will automatically remove the placeholder
              fetch('/api/slides', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  id: parsedResult.slideId,
                  html: parsedResult.html,
                  title: parsedResult.title || parsedResult.metadata?.title || 'AI Generated Slide',
                  type: parsedResult.metadata?.detectedType || 'ai-generated',
                  generatedAt: new Date().toISOString(),
                  presentationId: parsedResult.presentationId, // Include presentation context
                  toolCallId: toolInvocation.toolCallId // Include toolCallId so addSlideWithPresentation can remove the placeholder
                })
              }).then(response => {
              if (response && response.ok) {
                logger.info('ToolInvocationInterceptor', 'Successfully replaced placeholder with real slide', {
                  slideId: parsedResult.slideId,
                  title: parsedResult.title,
                  presentationId: parsedResult.presentationId,
                  toolCallId: toolInvocation.toolCallId
                });
              } else {
                logger.error('ToolInvocationInterceptor', 'Failed to add real slide');
              }
            }).catch(error => {
              logger.error('ToolInvocationInterceptor', 'Failed to add real slide', { error });
            });
            }, 100); // 100ms delay to prevent race conditions
          } catch (error) {
            logger.error('ToolInvocationInterceptor', 'Failed to call simple store API', { error });
          }
        }

        // First check if the slide already exists in the store
        const existingSlide = appStore.getState().currentSlides.find(s => s.id === parsedResult.slideId);
        
        if (existingSlide && existingSlide.status === 'generating') {
          // The slide is stuck in generating status - update it directly
          logger.info('ToolInvocationInterceptor', 'Found slide stuck in generating status, fixing it');
          
          // Look for the HTML in the store (it might have been updated by the handler)
          if (existingSlide.content && existingSlide.content.includes('AI is generating your slide')) {
            // This is still the loading animation - the real content wasn't set
            logger.warn('ToolInvocationInterceptor', 'Slide still has loading animation, needs real content');
          } else if (existingSlide.content && existingSlide.content.length > 500) {
            // The content looks like real HTML - just update the status
            logger.info('ToolInvocationInterceptor', 'Updating slide status to complete');
            appStore.getState().updateSlide(parsedResult.slideId, {
              status: 'complete'
            });
          }
        }
        
        // Always enable report mode (defer to avoid React error)
        if (!appStore.getState().reportMode) {
          setTimeout(() => {
            appStore.getState().toggleReportMode();
          }, 0);
        }
      } else {
        logger.warn('ToolInvocationInterceptor', 'No slideId found in parsed result', { parsedResult });
      }
    }

    // Check for export_deck tool
    if (toolName === 'slide-generator_export_deck') {
      logger.info('ToolInvocationInterceptor', 'Detected export_deck tool');
      
      // Enable report mode for export
      const state = appStore.getState();
      if (!state.reportMode) {
        logger.info('ToolInvocationInterceptor', 'Enabling report mode for export');
        setTimeout(() => {
          appStore.getState().toggleReportMode();
        }, 0);
      }
    }
  }

  /**
   * Process all tool invocations in a message
   */
  static processMessage(message: any) {
    if (!message.parts) return;
    
    // Create a unique message ID based on content
    const messageId = JSON.stringify({
      id: message.id,
      parts: message.parts.map((p: any) => ({
        type: p.type,
        toolCallId: p.toolInvocation?.toolCallId,
        toolName: p.toolInvocation?.toolName
      }))
    });
    
    // Check if we've already processed this exact message
    if (this.processedMessages.has(messageId)) {
      logger.info('ToolInvocationInterceptor', 'Message already processed, skipping', {
        messageId: message.id
      });
      return;
    }
    
    // Mark message as processed
    this.processedMessages.add(messageId);
    logger.info('ToolInvocationInterceptor', 'Processing new message', {
      messageId: message.id,
      partsCount: message.parts.length
    });

    message.parts.forEach((part: any) => {
      if (part.type === 'tool-invocation' && part.toolInvocation) {
        this.processToolInvocation(part.toolInvocation);
      }
    });
  }
}