/**
 * Bridge between MCP slide-generator server and local slide orchestrator
 * This intercepts MCP tool calls and triggers the local slide generation
 */

import { slideOrchestrator } from "./orchestrator";
import { logger } from "./debug-logger";

export interface MCPToolCall {
  tool: string;
  arguments: any;
}

export interface MCPToolResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Handle MCP tool calls and bridge them to local slide generation
 */
export async function handleMCPSlideToolCall(
  tool: string, 
  args: any
): Promise<MCPToolResponse> {
  logger.info('MCPBridge', 'Handling MCP tool call', { tool, args });

  try {
    switch (tool) {
      case 'startPresentation': {
        const { context } = args;
        logger.info('MCPBridge', 'Starting presentation', context);
        
        // Bridge to local orchestrator
        slideOrchestrator.startPresentation({
          title: context.title || 'Untitled Presentation',
          company: context.company,
          author: context.author,
          presentationType: context.presentationType,
          audience: context.audience
        });
        
        return {
          success: true,
          message: `Started new presentation: ${context.title}`
        };
      }

      case 'addSlide': {
        const { slide } = args;
        logger.info('MCPBridge', 'Adding slide', slide);
        
        // Bridge to local orchestrator
        slideOrchestrator.queueSlide({
          type: slide.type,
          title: slide.title,
          content: slide.content,
          metadata: slide.metadata
        });
        
        return {
          success: true,
          message: `Queued ${slide.type} slide`
        };
      }

      case 'generateSlide': {
        // This is called by the MCP server directly, not needed here
        logger.warn('MCPBridge', 'generateSlide should be handled by MCP server');
        return {
          success: false,
          error: 'This tool should be handled by MCP server'
        };
      }

      default:
        logger.warn('MCPBridge', 'Unknown tool', { tool });
        return {
          success: false,
          error: `Unknown tool: ${tool}`
        };
    }
  } catch (error) {
    logger.error('MCPBridge', 'Error handling MCP tool call', { tool, error });
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Check if this is a slide-related MCP tool
 */
export function isSlideRelatedMCPTool(toolName: string): boolean {
  return ['startPresentation', 'addSlide'].includes(toolName);
}