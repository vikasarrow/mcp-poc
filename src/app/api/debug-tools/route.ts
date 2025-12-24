import { NextRequest, NextResponse } from "next/server";
import { slideGeneratorTools } from "@/ai/tools/slide-generator";

export async function GET(request: NextRequest) {
  try {
    // Test if tools are properly defined
    const toolNames = Object.keys(slideGeneratorTools);
    
    // Get tool descriptions
    const toolDescriptions = Object.entries(slideGeneratorTools).map(([name, tool]) => ({
      name,
      description: (tool as any).description,
      parameters: (tool as any).parameters?.shape ? Object.keys((tool as any).parameters.shape) : []
    }));
    
    return NextResponse.json({
      success: true,
      toolCount: toolNames.length,
      toolNames,
      toolDescriptions
    });
    
  } catch (error) {
    return NextResponse.json({ 
      error: 'Failed to get tool info',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}