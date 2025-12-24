import { appStore } from "@/app/store";
import { slideOrchestrator, SlideData, PresentationContext } from "./orchestrator";

export interface DataPoint {
  type: 'metric' | 'chart' | 'table' | 'text';
  label: string;
  value: any;
  metadata?: Record<string, any>;
}

export class SlideDataCollector {
  private static instance: SlideDataCollector;
  private collectedData: DataPoint[] = [];
  private context: PresentationContext | null = null;
  private isCollecting = false;

  private constructor() {}

  static getInstance(): SlideDataCollector {
    if (!SlideDataCollector.instance) {
      SlideDataCollector.instance = new SlideDataCollector();
    }
    return SlideDataCollector.instance;
  }

  /**
   * Start collecting data for a presentation
   */
  startCollection(context: PresentationContext) {
    this.context = context;
    this.collectedData = [];
    this.isCollecting = true;
    
    // Initialize the presentation
    slideOrchestrator.startPresentation(context);
    
    // Add title slide
    slideOrchestrator.queueSlide({
      type: 'title',
      title: context.title,
      content: {
        subtitle: `${context.presentationType || 'Report'} - ${new Date().toLocaleDateString()}`,
        author: context.author || 'Tower360 AI Assistant',
        company: context.company || 'Tower360'
      }
    });
  }

  /**
   * Add data point from conversation
   */
  addDataPoint(data: DataPoint) {
    if (!this.isCollecting) return;
    
    this.collectedData.push(data);
    
    // Analyze if we have enough data for a slide
    this.analyzeAndCreateSlides();
  }

  /**
   * Analyze collected data and create slides
   */
  private analyzeAndCreateSlides() {
    // Group metrics for a metrics slide
    const metrics = this.collectedData.filter(d => d.type === 'metric' && !d.metadata?.processed);
    
    if (metrics.length >= 3) {
      // Create metrics slide
      const metricsData: Record<string, any> = {};
      
      metrics.forEach(metric => {
        metricsData[metric.label] = metric.value;
        metric.metadata = { ...metric.metadata, processed: true };
      });
      
      slideOrchestrator.queueSlide({
        type: 'metrics',
        title: 'Key Performance Indicators',
        content: metricsData
      });
    }
    
    // Check for chart data
    const chartData = this.collectedData.filter(d => d.type === 'chart' && !d.metadata?.processed);
    
    chartData.forEach(chart => {
      slideOrchestrator.queueSlide({
        type: 'chart',
        title: chart.label,
        content: chart.value
      });
      chart.metadata = { ...chart.metadata, processed: true };
    });
    
    // Check for table data
    const tableData = this.collectedData.filter(d => d.type === 'table' && !d.metadata?.processed);
    
    tableData.forEach(table => {
      slideOrchestrator.queueSlide({
        type: 'table',
        title: table.label,
        content: table.value
      });
      table.metadata = { ...table.metadata, processed: true };
    });
  }

  /**
   * Extract data from AI message parts
   */
  static extractDataFromMessage(message: any): DataPoint[] {
    const dataPoints: DataPoint[] = [];
    
    // Check if message has parts (tool invocations)
    if (message.parts && Array.isArray(message.parts)) {
      message.parts.forEach((part: any) => {
        if (part.type === 'tool-result' && part.result) {
          const toolName = part.toolName;
          const result = part.result;
          
          switch (toolName) {
            case 'metric_card':
              if (result.label && result.value !== undefined) {
                dataPoints.push({
                  type: 'metric',
                  label: result.label,
                  value: {
                    value: result.value,
                    unit: result.unit || '',
                    trend: result.trend,
                    comparisonValue: result.comparisonValue,
                    comparisonLabel: result.comparisonLabel
                  }
                });
              }
              break;
              
            case 'chart_card':
              if (result.data) {
                dataPoints.push({
                  type: 'chart',
                  label: result.title || 'Chart',
                  value: {
                    chartType: result.type || 'bar',
                    data: result.data,
                    options: result.options || {}
                  }
                });
              }
              break;
              
            case 'table_card':
              if (result.headers && result.rows) {
                dataPoints.push({
                  type: 'table',
                  label: result.title || 'Table',
                  value: {
                    headers: result.headers,
                    rows: result.rows
                  }
                });
              }
              break;
          }
        }
      });
    }
    
    return dataPoints;
  }

  /**
   * Extract data from AI response (legacy)
   */
  static extractDataFromResponse(response: any): DataPoint[] {
    // Try new format first
    if (response.parts) {
      return this.extractDataFromMessage(response);
    }
    
    // Legacy format
    const dataPoints: DataPoint[] = [];
    
    // Look for tool calls in the response
    if (response.toolCalls) {
      response.toolCalls.forEach((toolCall: any) => {
        switch (toolCall.toolName) {
          case 'metric_card':
            dataPoints.push({
              type: 'metric',
              label: toolCall.args.label || 'Metric',
              value: {
                value: toolCall.args.value,
                unit: toolCall.args.unit,
                trend: toolCall.args.trend,
                comparisonValue: toolCall.args.comparisonValue,
                comparisonLabel: toolCall.args.comparisonLabel
              }
            });
            break;
            
          case 'chart_card':
            dataPoints.push({
              type: 'chart',
              label: toolCall.args.title || 'Chart',
              value: {
                chartType: toolCall.args.type,
                data: toolCall.args.data,
                options: toolCall.args.options
              }
            });
            break;
            
          case 'table_card':
            dataPoints.push({
              type: 'table',
              label: toolCall.args.title || 'Table',
              value: {
                headers: toolCall.args.headers,
                rows: toolCall.args.rows
              }
            });
            break;
        }
      });
    }
    
    return dataPoints;
  }

  /**
   * Complete the presentation
   */
  completePresentation() {
    if (!this.isCollecting) return;
    
    // Add any remaining unprocessed data
    this.analyzeAndCreateSlides();
    
    // Add summary slide
    const summaryPoints = this.generateSummary();
    if (summaryPoints.length > 0) {
      slideOrchestrator.queueSlide({
        type: 'content',
        title: 'Summary',
        content: {
          points: summaryPoints
        }
      });
    }
    
    this.isCollecting = false;
    this.collectedData = [];
  }

  /**
   * Generate summary points from collected data
   */
  private generateSummary(): string[] {
    const points: string[] = [];
    
    // Count different types of data
    const metricsCount = this.collectedData.filter(d => d.type === 'metric').length;
    const chartsCount = this.collectedData.filter(d => d.type === 'chart').length;
    const tablesCount = this.collectedData.filter(d => d.type === 'table').length;
    
    if (metricsCount > 0) {
      points.push(`Analyzed ${metricsCount} key performance metrics`);
    }
    
    if (chartsCount > 0) {
      points.push(`Generated ${chartsCount} data visualizations`);
    }
    
    if (tablesCount > 0) {
      points.push(`Compiled ${tablesCount} data tables`);
    }
    
    // Add context-specific summary
    if (this.context?.presentationType === 'portfolio_report') {
      points.push('Portfolio performance analysis complete');
    } else if (this.context?.presentationType === 'market_analysis') {
      points.push('Market analysis findings documented');
    }
    
    return points;
  }

  /**
   * Check if currently collecting data
   */
  isActive(): boolean {
    return this.isCollecting;
  }
}

// Export singleton instance
export const slideDataCollector = SlideDataCollector.getInstance();