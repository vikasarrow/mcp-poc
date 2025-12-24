import { NextRequest, NextResponse } from 'next/server';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const UPLOAD_DIR = path.join(os.tmpdir(), 'mcp-uploads');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export async function POST(request: NextRequest) {
  try {
    const { fileName, content, fileType } = await request.json();
    
    if (!fileName || !content) {
      return NextResponse.json({ error: 'Missing fileName or content' }, { status: 400 });
    }
    
    // Convert base64 to buffer and save file
    const fileBuffer = Buffer.from(content, 'base64');
    const filePath = path.join(UPLOAD_DIR, fileName);
    
    fs.writeFileSync(filePath, fileBuffer);
    
    console.log(`✅ Saved uploaded file: ${fileName} to ${filePath}`);
    
    return NextResponse.json({ 
      success: true, 
      filePath: path.resolve(filePath),
      size: fileBuffer.length 
    });
    
  } catch (error) {
    console.error('Error saving file:', error);
    return NextResponse.json({ error: 'Failed to save file' }, { status: 500 });
  }
} 