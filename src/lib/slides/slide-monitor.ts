/**
 * Slide Monitor - Monitors for slide generation from MCP tools and adds them to the store
 */

import { appStore } from "@/app/store";

export class SlideMonitor {
  private static instance: SlideMonitor;
  private pendingSlides = new Map<string, any>();
  
  private constructor() {
    console.log('🔍 [SlideMonitor] Initialized');
  }
  
  static getInstance(): SlideMonitor {
    if (!SlideMonitor.instance) {
      SlideMonitor.instance = new SlideMonitor();
    }
    return SlideMonitor.instance;
  }
  
  /**
   * Register a slide that's being generated
   */
  registerSlide(slideId: string, metadata: any = {}) {
    console.log('📝 [SlideMonitor] Registering slide:', slideId);
    this.pendingSlides.set(slideId, {
      ...metadata,
      registeredAt: Date.now()
    });
    
    // Enable report mode (defer to avoid React error)
    if (!appStore.getState().reportMode) {
      console.log('🎯 [SlideMonitor] Enabling report mode');
      setTimeout(() => {
        appStore.getState().toggleReportMode();
      }, 0);
    }
    
    // Add a placeholder slide
    const existingSlide = appStore.getState().currentSlides.find(s => s.id === slideId);
    if (!existingSlide) {
      console.log('➕ [SlideMonitor] Adding placeholder slide');
      appStore.getState().addSlide({
        id: slideId,
        type: 'generating',
        content: this.getLoadingHTML(slideId),
        data: metadata,
        status: 'generating'
      });
    }
  }
  
  /**
   * Update a slide with HTML content
   */
  updateSlideContent(slideId: string, html: string, metadata: any = {}) {
    console.log('🎨 [SlideMonitor] Updating slide content:', {
      slideId,
      htmlLength: html.length,
      htmlPreview: html.substring(0, 100) + '...'
    });
    
    // Ensure report mode is on
    const currentReportMode = appStore.getState().reportMode;
    console.log('🎯 [SlideMonitor] Report mode status:', currentReportMode);
    
    if (!currentReportMode) {
      console.log('🔄 [SlideMonitor] Toggling report mode ON');
      setTimeout(() => {
        appStore.getState().toggleReportMode();
        console.log('🎯 [SlideMonitor] Report mode after toggle:', appStore.getState().reportMode);
      }, 0);
    }
    
    // Check if slide exists
    const existingSlide = appStore.getState().currentSlides.find(s => s.id === slideId);
    
    if (existingSlide) {
      // Update existing slide
      appStore.getState().updateSlide(slideId, {
        content: html,
        type: metadata.type || 'content',
        data: { ...existingSlide.data, ...metadata },
        status: 'complete'
      });
    } else {
      // Add new slide
      appStore.getState().addSlide({
        id: slideId,
        type: metadata.type || 'content',
        content: html,
        data: metadata,
        status: 'complete'
      });
    }
    
    // Remove from pending
    this.pendingSlides.delete(slideId);
    
    // Log final state
    const finalState = appStore.getState();
    console.log('✅ [SlideMonitor] Slide updated successfully', {
      reportMode: finalState.reportMode,
      totalSlides: finalState.currentSlides.length,
      slides: finalState.currentSlides.map(s => ({
        id: s.id,
        status: s.status,
        contentLength: s.content?.length
      }))
    });
  }
  
  /**
   * Get loading HTML
   */
  private getLoadingHTML(slideId: string): string {
    return `
      <div class="slide bg-gradient-to-br from-blue-600 to-purple-600 p-8 min-h-screen flex items-center justify-center text-white">
        <div class="text-center">
          <div class="mb-8">
            <div class="inline-block animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent"></div>
          </div>
          <h2 class="text-2xl font-bold mb-4">Generating Slide...</h2>
          <p class="text-lg opacity-80">AI is creating your slide</p>
          <p class="text-sm opacity-60 mt-2">ID: ${slideId}</p>
        </div>
      </div>
    `;
  }
  
  /**
   * Manually add a slide (for testing)
   */
  addTestSlide(html: string, metadata: any = {}) {
    const slideId = `test-${Date.now()}`;
    this.updateSlideContent(slideId, html, metadata);
    return slideId;
  }
}

// Export singleton instance
export const slideMonitor = SlideMonitor.getInstance();