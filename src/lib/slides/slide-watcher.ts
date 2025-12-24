/**
 * Simple slide watcher that monitors and fixes slide states
 */
import { appStore } from "@/app/store";

class SlideWatcher {
  private watchInterval: NodeJS.Timeout | null = null;
  
  start() {
    if (this.watchInterval) return;
    
    console.log('👁️ [SlideWatcher] Starting slide monitoring');
    
    // Check every second
    this.watchInterval = setInterval(() => {
      const state = appStore.getState();
      const slides = state.currentSlides;
      
      if (slides.length === 0) return;
      
      // Find slides that might be stuck
      slides.forEach(slide => {
        if (slide.status === 'generating' && slide.content) {
          // Check if it has real content (not loading animation)
          const hasLoadingText = slide.content.includes('AI is generating your slide');
          const hasSubstantialContent = slide.content.length > 500;
          
          if (!hasLoadingText && hasSubstantialContent) {
            console.log('👁️ [SlideWatcher] Found stuck slide, fixing:', slide.id);
            appStore.getState().updateSlide(slide.id, { status: 'complete' });
          }
        }
      });
      
      // Also check report mode
      if (slides.length > 0 && !state.reportMode) {
        console.log('👁️ [SlideWatcher] Slides exist but report mode is off, enabling');
        setTimeout(() => {
          appStore.getState().toggleReportMode();
        }, 0);
      }
    }, 1000);
  }
  
  stop() {
    if (this.watchInterval) {
      clearInterval(this.watchInterval);
      this.watchInterval = null;
      console.log('👁️ [SlideWatcher] Stopped monitoring');
    }
  }
}

export const slideWatcher = new SlideWatcher();

// Auto-start in browser
if (typeof window !== 'undefined') {
  slideWatcher.start();
}