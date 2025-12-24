import { NextRequest, NextResponse } from "next/server";
import { mcpClientsManager } from "@/app/api/mcp/mcp-manager";
import { logger } from "@/lib/slides/debug-logger";

export async function POST(request: NextRequest) {
  try {
    const { server, tool, arguments: args } = await request.json();
    
    logger.info('MCPToolRoute', 'MCP tool request', { server, tool, args });
    console.error(`[API] *** MCP TOOL CALLED *** Server: ${server}, Tool: ${tool}, Args count: ${Object.keys(args || {}).length}`);

    // Get all available tools and find the matching one
    const tools = mcpClientsManager.tools();
    const toolKey = `${server}_${tool}`;
    const mcpTool = tools[toolKey];

    if (!mcpTool) {
      // List available tools for debugging
      const availableTools = Object.keys(tools).filter(k => k.startsWith(server));
      logger.error('MCPToolRoute', `Tool ${toolKey} not found`, { availableTools });
      return NextResponse.json(
        { error: `MCP tool '${toolKey}' not found` },
        { status: 404 }
      );
    }

    // Execute the tool
    try {
      logger.debug('MCPToolRoute', 'Executing MCP tool', { toolKey });
      const result = await mcpTool.execute(args);
      logger.info('MCPToolRoute', 'MCP tool execution success', { toolKey, result });
      return NextResponse.json(result);
    } catch (toolError) {
      logger.error('MCPToolRoute', `Tool execution error for ${toolKey}`, { error: toolError });
      return NextResponse.json(
        { error: `Tool execution failed: ${toolError instanceof Error ? toolError.message : 'Unknown error'}` },
        { status: 500 }
      );
    }
  } catch (error) {
    logger.error('MCPToolRoute', 'MCP tool call error', { error });
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}