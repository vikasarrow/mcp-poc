/**
 * Debug logger for slide generation system
 * Simple console logger that can be used on client and server
 */

export interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  component: string;
  message: string;
  data?: any;
}

class DebugLogger {
  private static instance: DebugLogger;
  private logQueue: LogEntry[] = [];
  private lastFlush = 0;
  private flushInterval = 5000; // Flush every 5 seconds instead of every log

  private constructor() {}

  static getInstance(): DebugLogger {
    if (!DebugLogger.instance) {
      DebugLogger.instance = new DebugLogger();
    }
    return DebugLogger.instance;
  }

  private log(level: LogEntry['level'], component: string, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    
    // Browser-safe console log with styling
    if (typeof window !== 'undefined') {
      const styles = {
        info: 'color: #0ea5e9',
        warn: 'color: #f59e0b',
        error: 'color: #ef4444',
        debug: 'color: #8b5cf6'
      };
      
      console.log(
        `%c[${timestamp}] [${level.toUpperCase()}] [${component}]%c ${message}`,
        styles[level] + '; font-weight: bold',
        'color: inherit',
        data || ''
      );
      
      // Queue log for batched server sending
      this.logQueue.push({ timestamp, level, component, message, data });
      this.flushLogsIfNeeded();
    } else {
      // Node.js console log with color codes
      const colors = {
        info: '\x1b[36m',
        warn: '\x1b[33m',
        error: '\x1b[31m',
        debug: '\x1b[35m'
      };
      
      console.log(
        `${colors[level]}[${timestamp}] [${level.toUpperCase()}] [${component}]\x1b[0m ${message}`,
        data ? JSON.stringify(data, null, 2) : ''
      );
    }
  }

  info(component: string, message: string, data?: any) {
    this.log('info', component, message, data);
  }

  warn(component: string, message: string, data?: any) {
    this.log('warn', component, message, data);
  }

  error(component: string, message: string, data?: any) {
    this.log('error', component, message, data);
  }

  debug(component: string, message: string, data?: any) {
    this.log('debug', component, message, data);
  }

  private flushLogsIfNeeded() {
    const now = Date.now();
    if (now - this.lastFlush > this.flushInterval && this.logQueue.length > 0) {
      this.flushLogs();
    }
  }

  private flushLogs() {
    if (this.logQueue.length === 0) return;
    
    const logsToSend = [...this.logQueue];
    this.logQueue = [];
    this.lastFlush = Date.now();
    
    // Send batched logs to server
    fetch('/api/debug-log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ logs: logsToSend })
    }).catch(() => {
      // Ignore errors to avoid breaking the app
    });
  }
}

export const logger = DebugLogger.getInstance();