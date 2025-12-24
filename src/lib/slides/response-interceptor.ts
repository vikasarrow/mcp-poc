import { appStore } from "@/app/store";
import { slideDataCollector } from "./data-collector";

export class ResponseInterceptor {
  /**
   * Intercept and process AI response for slide generation
   */
  static processResponse(response: any) {
    const reportMode = appStore.getState().reportMode;
    
    if (!reportMode || !slideDataCollector.isActive()) {
      return;
    }
    
    // Extract data points from the response
    const dataPoints = slideDataCollector.extractDataFromResponse(response);
    
    // Add data points to collector
    dataPoints.forEach(point => {
      slideDataCollector.addDataPoint(point);
    });
  }
  
  /**
   * Check if a user message is requesting a report/presentation
   */
  static checkForReportRequest(message: string): boolean {
    const reportKeywords = [
      'create a presentation',
      'make a presentation',
      'generate a report',
      'create a report',
      'make slides',
      'create slides',
      'presentation about',
      'report on',
      'portfolio report',
      'performance report',
      'summary presentation',
      'quarterly report',
      'annual report'
    ];
    
    const lowerMessage = message.toLowerCase();
    return reportKeywords.some(keyword => lowerMessage.includes(keyword));
  }
  
  /**
   * Extract presentation context from user message
   */
  static extractPresentationContext(message: string): {
    title: string;
    presentationType?: string;
  } {
    const lowerMessage = message.toLowerCase();
    
    // Determine presentation type
    let presentationType = 'general';
    if (lowerMessage.includes('portfolio')) {
      presentationType = 'portfolio_report';
    } else if (lowerMessage.includes('market')) {
      presentationType = 'market_analysis';
    } else if (lowerMessage.includes('performance')) {
      presentationType = 'performance_review';
    } else if (lowerMessage.includes('quarterly') || lowerMessage.includes('q1') || 
               lowerMessage.includes('q2') || lowerMessage.includes('q3') || 
               lowerMessage.includes('q4')) {
      presentationType = 'quarterly_report';
    }
    
    // Extract title
    let title = 'Presentation';
    
    // Try to extract title from phrases like "presentation about X" or "report on Y"
    const titlePatterns = [
      /presentation (?:about|on|for) ([^,.]+)/i,
      /report (?:about|on|for) ([^,.]+)/i,
      /create (?:a )?([^,.]+ (?:report|presentation))/i,
      /generate (?:a )?([^,.]+ (?:report|presentation))/i
    ];
    
    for (const pattern of titlePatterns) {
      const match = message.match(pattern);
      if (match) {
        title = match[1].trim()
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        break;
      }
    }
    
    // Default titles based on type
    if (title === 'Presentation') {
      const defaultTitles: Record<string, string> = {
        portfolio_report: 'Portfolio Performance Report',
        market_analysis: 'Market Analysis Report',
        performance_review: 'Performance Review',
        quarterly_report: 'Quarterly Report',
        general: 'Data Analysis Report'
      };
      title = defaultTitles[presentationType] || 'Presentation';
    }
    
    return { title, presentationType };
  }
}