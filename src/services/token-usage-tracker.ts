import { calculateTokenCost, formatCost, getModelPricing } from '@/config/model-pricing';

export interface TokenUsageEvent {
  slideNumber?: number;
  provider: string;
  model: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  timestamp: string;
  sessionId?: string;
  operation?: string; // e.g., 'slide-generation', 'pptx-conversion'
}

export interface UsageSession {
  sessionId: string;
  startTime: string;
  endTime?: string;
  operation: string;
  events: TokenUsageEvent[];
  totalCost?: number;
}

class TokenUsageTracker {
  private sessions: Map<string, UsageSession> = new Map();
  private currentSessionId: string | null = null;

  // Start a new tracking session
  startSession(operation: string, sessionId?: string): string {
    const id = sessionId || `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const session: UsageSession = {
      sessionId: id,
      startTime: new Date().toISOString(),
      operation,
      events: []
    };
    
    this.sessions.set(id, session);
    this.currentSessionId = id;
    
    console.log(`🎯 [TokenTracker] Started session: ${id} (${operation})`);
    return id;
  }

  // End a tracking session and calculate total cost
  endSession(sessionId?: string): UsageSession | null {
    const id = sessionId || this.currentSessionId;
    if (!id) return null;

    const session = this.sessions.get(id);
    if (!session) return null;

    session.endTime = new Date().toISOString();
    session.totalCost = this.calculateSessionCost(session);
    
    if (this.currentSessionId === id) {
      this.currentSessionId = null;
    }

    console.log(`🏁 [TokenTracker] Ended session: ${id}`);
    console.log(`💰 [TokenTracker] Total cost: ${formatCost(session.totalCost)}`);
    
    return session;
  }

  // Track a token usage event
  trackUsage(event: Omit<TokenUsageEvent, 'sessionId'>): void {
    const sessionId = this.currentSessionId;
    if (!sessionId) {
      console.warn('[TokenTracker] No active session, creating temporary session');
      this.startSession('unknown');
    }

    const fullEvent: TokenUsageEvent = {
      ...event,
      sessionId: this.currentSessionId!
    };

    const session = this.sessions.get(this.currentSessionId!);
    if (session) {
      session.events.push(fullEvent);
      
      // Calculate cost for this event
      const cost = calculateTokenCost(
        event.model,
        event.usage.promptTokens,
        event.usage.completionTokens
      );

      if (cost) {
        console.log(`💸 [TokenTracker] Event cost: ${formatCost(cost.totalCost)} (${event.model})`);
        console.log(`   Input: ${event.usage.promptTokens} tokens (${formatCost(cost.inputCost)})`);
        console.log(`   Output: ${event.usage.completionTokens} tokens (${formatCost(cost.outputCost)})`);
      } else {
        console.warn(`[TokenTracker] No pricing data for model: ${event.model}`);
      }
    }
  }

  // Calculate total cost for a session
  private calculateSessionCost(session: UsageSession): number {
    let totalCost = 0;

    for (const event of session.events) {
      const cost = calculateTokenCost(
        event.model,
        event.usage.promptTokens,
        event.usage.completionTokens
      );
      
      if (cost) {
        totalCost += cost.totalCost;
      }
    }

    return totalCost;
  }

  // Get session summary
  getSessionSummary(sessionId: string): {
    session: UsageSession;
    breakdown: Array<{
      model: string;
      events: number;
      totalTokens: number;
      cost: number;
    }>;
  } | null {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    // Group by model
    const modelBreakdown = new Map<string, {
      events: number;
      totalTokens: number;
      cost: number;
    }>();

    for (const event of session.events) {
      const existing = modelBreakdown.get(event.model) || {
        events: 0,
        totalTokens: 0,
        cost: 0
      };

      const cost = calculateTokenCost(
        event.model,
        event.usage.promptTokens,
        event.usage.completionTokens
      );

      existing.events += 1;
      existing.totalTokens += event.usage.totalTokens;
      existing.cost += cost?.totalCost || 0;

      modelBreakdown.set(event.model, existing);
    }

    return {
      session,
      breakdown: Array.from(modelBreakdown.entries()).map(([model, data]) => ({
        model,
        ...data
      }))
    };
  }

  // Get all sessions
  getAllSessions(): UsageSession[] {
    return Array.from(this.sessions.values());
  }

  // Clear old sessions (keep last N sessions)
  cleanup(keepLastN: number = 50): void {
    const sessions = Array.from(this.sessions.values())
      .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

    if (sessions.length > keepLastN) {
      const toDelete = sessions.slice(keepLastN);
      for (const session of toDelete) {
        this.sessions.delete(session.sessionId);
      }
      console.log(`🧹 [TokenTracker] Cleaned up ${toDelete.length} old sessions`);
    }
  }

  // Export session data for analysis
  exportSessionData(sessionId?: string): any {
    if (sessionId) {
      const session = this.sessions.get(sessionId);
      return session ? this.getSessionSummary(sessionId) : null;
    }

    // Export all sessions
    return Array.from(this.sessions.values()).map(session => 
      this.getSessionSummary(session.sessionId)
    );
  }
}

// Global instance
export const tokenTracker = new TokenUsageTracker();

// Helper function to format usage summary for display
export function formatUsageSummary(summary: ReturnType<TokenUsageTracker['getSessionSummary']>): string {
  if (!summary) return 'No session data';

  const { session, breakdown } = summary;
  const duration = session.endTime 
    ? Math.round((new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 1000)
    : 'ongoing';

  let output = `📊 Session: ${session.sessionId}\n`;
  output += `🎯 Operation: ${session.operation}\n`;
  output += `⏱️ Duration: ${duration}s\n`;
  output += `💰 Total Cost: ${formatCost(session.totalCost || 0)}\n\n`;

  if (breakdown.length > 0) {
    output += `📈 Model Breakdown:\n`;
    for (const item of breakdown) {
      const pricing = getModelPricing(item.model);
      output += `  ${item.model}:\n`;
      output += `    Events: ${item.events}\n`;
      output += `    Tokens: ${item.totalTokens.toLocaleString()}\n`;
      output += `    Cost: ${formatCost(item.cost)}\n`;
      if (pricing) {
        output += `    Context: ${pricing.maxContext}\n`;
      }
      output += `\n`;
    }
  }

  return output;
} 