import { Buffer } from 'buffer';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

export interface ProcessedFile {
  name: string;
  type: string;
  absolutePath?: string; // Optional for URLs
  url?: string; // Optional for URLs
  size?: number; // Optional for URLs
  isUrl: boolean;
}

// Define a consistent upload directory
const UPLOAD_DIR = path.join(os.tmpdir(), 'mcp-uploads');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export function processAttachedFiles(parts: any[]): ProcessedFile[] {
  const processedFiles: ProcessedFile[] = [];
  
  for (const part of parts) {
    if (part.type === 'text') {
      // Handle uploaded files
      if (part.text.includes('[ATTACHED FILE:')) {
        const fileMatch = part.text.match(/\[ATTACHED FILE: (.+?)\]\nFile Type: (.+?)\nFile Size: (.+?)\n\[END FILE\]/);
        
        if (fileMatch) {
          const [, fileName, fileType, fileSizeStr] = fileMatch;
          
          // Check if file exists in upload directory
          const filePath = path.join(UPLOAD_DIR, fileName);
          
          if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            
            processedFiles.push({
              name: fileName,
              type: fileType,
              absolutePath: path.resolve(filePath),
              size: stats.size,
              isUrl: false
            });
            
            console.log(`✅ Found uploaded file: ${fileName} at ${filePath}`);
          } else {
            console.error(`❌ File not found: ${fileName} at ${filePath}`);
          }
        }
      }
      
      // Handle URLs
      if (part.text.includes('[DATA URL:')) {
        const urlMatch = part.text.match(/\[DATA URL: (.+?)\]\nURL: (.+?)\nFile Type: (.+?)\n\[END URL\]/);
        
        if (urlMatch) {
          const [, fileName, url, fileType] = urlMatch;
          
          processedFiles.push({
            name: fileName,
            type: fileType,
            url: url,
            isUrl: true
          });
          
          console.log(`✅ Found data URL: ${fileName} at ${url}`);
        }
      }
    }
  }
  
  return processedFiles;
}

export function createFileProcessingPrompt(processedFiles: ProcessedFile[], userMessage: string): string {
  if (processedFiles.length === 0) {
    return userMessage;
  }
  
  const fileList = processedFiles.map(file => {
    if (file.isUrl) {
      return `- ${file.name} (${file.type}) → ${file.url}`;
    } else {
      return `- ${file.name} (${file.type}, ${file.size ? (file.size / 1024).toFixed(1) : '?'}KB) → ${file.absolutePath}`;
    }
  }).join('\n');
  
  return `The user has provided the following data sources:
${fileList}

${userMessage}`;
} 