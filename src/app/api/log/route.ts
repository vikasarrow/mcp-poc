import { NextRequest, NextResponse } from "next/server";
import * as fs from 'fs/promises';
import * as path from 'path';

export async function POST(request: NextRequest) {
  try {
    const logData = await request.json();
    
    // Create log directory
    const logDir = path.join(process.cwd(), 'logs');
    await fs.mkdir(logDir, { recursive: true });
    
    // Determine log file based on component
    const component = logData.component || 'general';
    const date = new Date().toISOString().split('T')[0];
    const logFile = path.join(logDir, `${component.toLowerCase()}-${date}.log`);
    
    // Append to log file
    await fs.appendFile(logFile, JSON.stringify(logData) + '\n');
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Logging error:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}