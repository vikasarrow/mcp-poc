import { NextRequest, NextResponse } from "next/server";
import * as fs from 'fs';
import * as path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Create logs directory if it doesn't exist
    const logDir = path.join(process.cwd(), 'logs');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    
    // Create log file for today
    const logFile = path.join(logDir, `slide-generation-${new Date().toISOString().split('T')[0]}.log`);
    
    let logEntries = '';
    
    // Handle both single logs and batched logs
    if (body.logs && Array.isArray(body.logs)) {
      // Batched logs
      for (const log of body.logs) {
        const logEntry = `[${log.timestamp}] [${log.level.toUpperCase()}] [${log.component}] ${log.message} ${log.data ? JSON.stringify(log.data) : ''}\n`;
        logEntries += logEntry;
      }
    } else {
      // Single log (backward compatibility)
      const { level, component, message, data } = body;
      const timestamp = new Date().toISOString();
      logEntries = `[${timestamp}] [${level.toUpperCase()}] [${component}] ${message} ${data ? JSON.stringify(data) : ''}\n`;
    }
    
    // Append to file
    fs.appendFileSync(logFile, logEntries);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to write log:', error);
    return NextResponse.json({ error: 'Failed to write log' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const logDir = path.join(process.cwd(), 'logs');
    const logFile = path.join(logDir, `slide-generation-${new Date().toISOString().split('T')[0]}.log`);
    
    if (!fs.existsSync(logFile)) {
      return NextResponse.json({ logs: [] });
    }
    
    const content = fs.readFileSync(logFile, 'utf-8');
    const lines = content.trim().split('\n').slice(-100); // Last 100 lines
    
    return NextResponse.json({ logs: lines });
  } catch (error) {
    console.error('Failed to read log:', error);
    return NextResponse.json({ error: 'Failed to read log' }, { status: 500 });
  }
}