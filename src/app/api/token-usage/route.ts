import { NextResponse } from 'next/server';
import { tokenTracker, formatUsageSummary } from '@/services/token-usage-tracker';

// GET - Get usage analytics
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    const format = searchParams.get('format') || 'json';

    if (sessionId) {
      // Get specific session
      const summary = tokenTracker.getSessionSummary(sessionId);
      if (!summary) {
        return NextResponse.json({ error: 'Session not found' }, { status: 404 });
      }

      if (format === 'text') {
        return new Response(formatUsageSummary(summary), {
          headers: { 'Content-Type': 'text/plain' }
        });
      }

      return NextResponse.json(summary);
    } else {
      // Get all sessions
      const sessions = tokenTracker.getAllSessions();
      return NextResponse.json({
        sessions: sessions.length,
        data: sessions.map(session => ({
          sessionId: session.sessionId,
          operation: session.operation,
          startTime: session.startTime,
          endTime: session.endTime,
          events: session.events.length,
          totalCost: session.totalCost
        }))
      });
    }
  } catch (error) {
    console.error('Token usage API error:', error);
    return NextResponse.json(
      { error: 'Failed to get usage data' },
      { status: 500 }
    );
  }
}

// POST - Track token usage
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, ...data } = body;

    switch (action) {
      case 'start-session':
        const sessionId = tokenTracker.startSession(data.operation, data.sessionId);
        return NextResponse.json({ sessionId });

      case 'end-session':
        const session = tokenTracker.endSession(data.sessionId);
        return NextResponse.json({ session });

      case 'track-usage':
        tokenTracker.trackUsage(data);
        return NextResponse.json({ success: true });

      case 'cleanup':
        tokenTracker.cleanup(data.keepLastN);
        return NextResponse.json({ success: true });

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Token usage tracking error:', error);
    return NextResponse.json(
      { error: 'Failed to track usage' },
      { status: 500 }
    );
  }
} 