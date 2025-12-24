import { appStore } from "@/app/store";
import { generateUUID } from "@/lib/utils";
import { logger } from "./debug-logger";

export interface SlideData {
  type: 'title' | 'content' | 'metrics' | 'chart' | 'table' | 'comparison';
  title?: string;
  content?: any;
  metadata?: Record<string, any>;
}

export interface PresentationContext {
  title: string;
  company?: string;
  author?: string;
  presentationType?: string;
  audience?: string;
}

export class SlideOrchestrator {
  private static instance: SlideOrchestrator;
  private isGenerating = false;
  private slideQueue: SlideData[] = [];
  private context: PresentationContext | null = null;

  private constructor() {}

  static getInstance(): SlideOrchestrator {
    if (!SlideOrchestrator.instance) {
      SlideOrchestrator.instance = new SlideOrchestrator();
    }
    return SlideOrchestrator.instance;
  }

  /**
   * Initialize a new presentation
   */
  startPresentation(context: PresentationContext) {
    logger.info('SlideOrchestrator', 'Starting presentation', context);
    this.context = context;
    appStore.getState().clearSlides();
    this.slideQueue = [];
    this.isGenerating = false;
    logger.info('SlideOrchestrator', 'Presentation initialized, slides cleared');
  }

  /**
   * Add a slide to the generation queue
   */
  queueSlide(slideData: SlideData) {
    logger.info('SlideOrchestrator', 'Queueing slide', { 
      type: slideData.type, 
      title: slideData.title,
      queueLength: this.slideQueue.length,
      isGenerating: this.isGenerating 
    });
    
    this.slideQueue.push(slideData);
    
    if (!this.isGenerating) {
      logger.info('SlideOrchestrator', 'Starting queue processing');
      // Start processing but don't await - it runs in background
      this.processQueue().catch(error => {
        logger.error('SlideOrchestrator', 'Queue processing failed', { error });
      });
    } else {
      logger.debug('SlideOrchestrator', 'Generator already running, slide queued');
    }
  }

  /**
   * Process slides one by one
   */
  private async processQueue() {
    logger.debug('SlideOrchestrator', 'processQueue called', { 
      queueLength: this.slideQueue.length,
      isGenerating: this.isGenerating 
    });

    if (this.isGenerating) {
      logger.debug('SlideOrchestrator', 'Already generating, skipping');
      return;
    }

    if (this.slideQueue.length === 0) {
      logger.info('SlideOrchestrator', 'Queue empty, stopping generation');
      this.isGenerating = false;
      return;
    }

    this.isGenerating = true;
    const slideData = this.slideQueue.shift()!;
    const slideId = generateUUID();

    logger.info('SlideOrchestrator', 'Processing slide', {
      slideId,
      type: slideData.type,
      title: slideData.title
    });

    // Add slide to store with pending status
    logger.debug('SlideOrchestrator', 'Adding slide to store with pending status');
    
    // Check current state before adding
    const stateBefore = appStore.getState();
    logger.debug('SlideOrchestrator', 'State before adding slide', {
      reportMode: stateBefore.reportMode,
      currentSlidesCount: stateBefore.currentSlides.length
    });
    
    appStore.getState().addSlide({
      id: slideId,
      type: slideData.type,
      content: '',
      data: slideData,
      status: 'pending'
    });

    // Log current slides in store
    const stateAfter = appStore.getState();
    logger.debug('SlideOrchestrator', 'State after adding slide', {
      reportMode: stateAfter.reportMode,
      currentSlidesCount: stateAfter.currentSlides.length,
      slides: stateAfter.currentSlides.map(s => ({ id: s.id, type: s.type, status: s.status }))
    });

    // Update to generating status immediately
    appStore.getState().updateSlide(slideId, { status: 'generating' });

    try {
      logger.info('SlideOrchestrator', 'Calling generateSlide', { slideId });
      // Call the slide generator MCP
      const response = await this.generateSlide(slideData);
      
      logger.info('SlideOrchestrator', 'Slide generated successfully', { 
        slideId,
        htmlLength: response.html?.length || 0 
      });

      // Update slide with generated content
      appStore.getState().updateSlide(slideId, {
        content: response.html,
        status: 'complete'
      });

      logger.debug('SlideOrchestrator', 'Slide updated with content', { slideId });
    } catch (error) {
      logger.error('SlideOrchestrator', 'Failed to generate slide', { slideId, error });
      appStore.getState().updateSlide(slideId, {
        content: '<div class="error">Failed to generate slide</div>',
        status: 'complete'
      });
    }

    // Mark generation as complete
    this.isGenerating = false;
    
    // Process next slide after a short delay
    logger.debug('SlideOrchestrator', 'Scheduling next slide processing');
    setTimeout(() => {
      this.processQueue().catch(error => {
        logger.error('SlideOrchestrator', 'Next slide processing failed', { error });
        this.isGenerating = false;
      });
    }, 500);
  }

  /**
   * Generate a single slide using the MCP
   */
  private async generateSlide(slideData: SlideData): Promise<{ html: string }> {
    try {
      const requestBody = {
        server: 'slide-generator',
        tool: 'generate_slide',
        arguments: {
          slideType: slideData.type,
          title: slideData.title || this.formatSlideTitle(slideData.type),
          props: this.formatSlideContent(slideData),
          outputFormat: 'html'
        }
      };

      logger.debug('SlideOrchestrator', 'Calling MCP tool', requestBody);

      // Call the MCP tool directly
      // Use the full URL to ensure it works in all contexts
      const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
      const response = await fetch(`${baseUrl}/api/mcp-tool`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      logger.debug('SlideOrchestrator', 'MCP response status', { 
        ok: response.ok, 
        status: response.status,
        statusText: response.statusText
      });

      if (!response.ok) {
        const error = await response.text();
        logger.error('SlideOrchestrator', 'MCP tool error response', { error });
        throw new Error('Failed to generate slide');
      }

      const result = await response.json();
      logger.debug('SlideOrchestrator', 'MCP result structure', {
        hasContent: !!result.content,
        contentType: Array.isArray(result.content) ? 'array' : typeof result.content,
        firstItem: result.content?.[0]
      });
      
      // The MCP returns { content: [{ type: "text", text: "JSON string" }] }
      if (result.content && Array.isArray(result.content) && result.content[0]?.text) {
        try {
          const parsedData = JSON.parse(result.content[0].text);
          logger.debug('SlideOrchestrator', 'Parsed MCP response', {
            hasHtml: !!parsedData.html,
            hasContent: !!parsedData.content,
            keys: Object.keys(parsedData)
          });
          
          // Extract HTML from the parsed response
          if (parsedData.html) {
            logger.info('SlideOrchestrator', 'HTML extracted successfully', { 
              htmlLength: parsedData.html.length 
            });
            return { html: parsedData.html };
          }
        } catch (e) {
          logger.error('SlideOrchestrator', 'Failed to parse MCP response as JSON', { error: e });
        }
      }

      // Fallback if no content
      logger.warn('SlideOrchestrator', 'Using fallback slide');
      return { html: this.createFallbackSlide(slideData) };
    } catch (error) {
      logger.error('SlideOrchestrator', 'Slide generation error', { error });
      return { html: this.createFallbackSlide(slideData) };
    }
  }

  /**
   * Format slide title based on type
   */
  private formatSlideTitle(type: string): string {
    const titles: Record<string, string> = {
      title: 'Presentation Title',
      metrics: 'Key Performance Metrics',
      chart: 'Data Visualization',
      table: 'Data Overview',
      comparison: 'Comparative Analysis',
      content: 'Summary'
    };
    return titles[type] || 'Slide';
  }

  /**
   * Format slide content based on type and data
   */
  private formatSlideContent(slideData: SlideData): Record<string, any> {
    const { type, content } = slideData;

    switch (type) {
      case 'title':
        return {
          subtitle: content?.subtitle || '',
          author: content?.author || this.context?.author || 'Tower360 AI Assistant',
          date: content?.date || new Date().toLocaleDateString()
        };

      case 'metrics':
        // Format metrics data
        const metrics = [];
        if (content && typeof content === 'object') {
          Object.entries(content).forEach(([key, value]) => {
            if (typeof value === 'number' || (typeof value === 'object' && value.value)) {
              metrics.push({
                label: this.formatMetricLabel(key),
                value: typeof value === 'number' ? value : value.value,
                unit: typeof value === 'object' ? value.unit : '',
                trend: typeof value === 'object' ? value.trend : undefined
              });
            }
          });
        }
        return { metrics };

      case 'chart':
        return {
          chartType: content?.chartType || 'bar',
          data: content?.data || {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [{
              label: 'Values',
              data: [0, 0, 0, 0]
            }]
          }
        };

      case 'table':
        return {
          headers: content?.headers || ['Column 1', 'Column 2'],
          rows: content?.rows || [['Data 1', 'Data 2']]
        };

      case 'comparison':
        return {
          items: content?.items || [
            { label: 'Item 1', value: 0 },
            { label: 'Item 2', value: 0 }
          ]
        };

      default:
        return { content: content || {} };
    }
  }

  /**
   * Format metric labels
   */
  private formatMetricLabel(key: string): string {
    const labelMap: Record<string, string> = {
      revenue: 'Revenue',
      occupancyRate: 'Occupancy Rate',
      noi: 'Net Operating Income',
      roi: 'Return on Investment',
      irr: 'Internal Rate of Return',
      totalUnits: 'Total Units',
      leasedUnits: 'Leased Units',
      vacantUnits: 'Vacant Units'
    };
    return labelMap[key] || key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
  }

  /**
   * Create a fallback slide if generation fails
   */
  private createFallbackSlide(slideData: SlideData): string {
    const title = slideData.title || 'Slide';
    const content = JSON.stringify(slideData.content || {}, null, 2);
    
    return `
      <div class="slide" style="padding: 40px; background: white; height: 100%; display: flex; flex-direction: column;">
        <h1 style="font-size: 36px; margin-bottom: 20px;">${title}</h1>
        <pre style="flex: 1; overflow: auto; background: #f5f5f5; padding: 20px; border-radius: 8px;">
${content}
        </pre>
      </div>
    `;
  }

  /**
   * Get orchestrator status for debugging
   */
  getStatus() {
    return {
      isGenerating: this.isGenerating,
      queueLength: this.slideQueue.length,
      hasContext: !!this.context,
      context: this.context
    };
  }

  /**
   * Extract slide-worthy content from chat messages
   */
  static extractSlideData(message: string): SlideData[] {
    const slides: SlideData[] = [];
    
    // Look for data patterns that could be slides
    // This is a simple implementation - in production, use more sophisticated NLP
    
    // Title slide detection
    if (message.toLowerCase().includes('presentation') || 
        message.toLowerCase().includes('report')) {
      slides.push({
        type: 'title',
        title: 'Portfolio Performance Report',
        content: {
          subtitle: 'Q4 2024 Analysis',
          author: 'Tower360 AI Assistant'
        }
      });
    }
    
    // Metrics detection
    const metricsPattern = /(?:revenue|occupancy|noi|roi|irr).*?(\d+(?:\.\d+)?)\s*(%|€|$|m|million)?/gi;
    const metrics = [...message.matchAll(metricsPattern)];
    
    if (metrics.length > 0) {
      const metricsData: Record<string, any> = {};
      
      metrics.forEach(match => {
        const metricName = match[0].split(/\s+/)[0].toLowerCase();
        const value = parseFloat(match[1]);
        const unit = match[2] || '';
        
        metricsData[metricName] = {
          value,
          unit,
          formatted: `${value}${unit}`
        };
      });
      
      slides.push({
        type: 'metrics',
        title: 'Key Performance Metrics',
        content: metricsData
      });
    }
    
    // Chart detection
    if (message.includes('trend') || message.includes('growth') || 
        message.includes('comparison')) {
      slides.push({
        type: 'chart',
        title: 'Performance Trends',
        content: {
          chartType: 'line',
          data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [{
              label: 'Revenue',
              data: [4.2, 4.5, 4.8, 5.2]
            }]
          }
        }
      });
    }
    
    return slides;
  }
}

// Export singleton instance
export const slideOrchestrator = SlideOrchestrator.getInstance();