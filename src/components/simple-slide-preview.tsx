"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Presentation } from 'lucide-react';
import { PresentationViewer } from './presentation-viewer';
import { useTheme } from 'next-themes';

interface SimpleSlide {
  id: string;
  html: string;
  title?: string;
  type?: string;
  generatedAt: string;
}

export function SimpleSlidePreview() {
  const [slides, setSlides] = useState<SimpleSlide[]>([]);
  const [showPresentation, setShowPresentation] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [presentationTitle, setPresentationTitle] = useState<string>('');
  const { resolvedTheme } = useTheme();
  

  // Fetch slides from the simple API
  const fetchSlides = useCallback(async () => {
    try {
      const response = await fetch('/api/slides');
      const data = await response.json();
      
      if (data.success) {
        // Only update if slides actually changed to prevent unnecessary re-renders
        const newSlides = data.slides || [];
        
        setSlides(prevSlides => {
          const currentSlidesJson = JSON.stringify(prevSlides);
          // Filter out dummy/test slides but keep placeholders
          const filteredSlides = (data.slides || []).filter(slide => {
            // Always keep placeholder slides
            if (slide.isPlaceholder) return true;
            
            const isDummy = slide.title?.toLowerCase().includes('dummy') ||
                           slide.title?.toLowerCase().includes('test') ||
                           slide.type === 'test' ||
                           slide.html?.includes('demonstration purposes') ||
                           slide.html?.includes('sample slide');
            return !isDummy;
          });
          const newSlidesJson = JSON.stringify(filteredSlides);
          
          if (currentSlidesJson !== newSlidesJson) {
            console.log('📱 [SimpleSlidePreview] Slides updated:', {
              count: filteredSlides.length,
              slideIds: filteredSlides.map((s: SimpleSlide) => s.id),
              firstSlide: filteredSlides[0] ? {
                id: filteredSlides[0].id,
                hasHtml: !!filteredSlides[0].html,
                htmlLength: filteredSlides[0].html?.length || 0,
                title: filteredSlides[0].title
              } : null
            });
            return filteredSlides;
          }
          return prevSlides; // No change, keep existing
        });
        
        // Always update timestamp (but this won't cause content re-render)
        if (data.lastUpdated !== lastUpdated) {
          setLastUpdated(data.lastUpdated || '');
        }
        
        // Update presentation title if available
        if (data.currentPresentationId && data.presentations?.[data.currentPresentationId]) {
          setPresentationTitle(data.presentations[data.currentPresentationId].title || 'Presentation');
        }
      }
    } catch (error) {
      console.error('❌ [SimpleSlidePreview] Error fetching slides:', error);
    } finally {
      setLoading(false);
    }
  }, [lastUpdated]); // Only depend on lastUpdated

  // Clear all slides
  const clearAllSlides = async () => {
    try {
      const response = await fetch('/api/clear-slides', { method: 'POST' });
      const data = await response.json();
      
      if (data.success) {
        setSlides([]);
        setCurrentIndex(0);
        setLastUpdated(new Date().toISOString());
        console.log('🗑️ [SimpleSlidePreview] Cleared all slides');
      }
    } catch (error) {
      console.error('❌ [SimpleSlidePreview] Error clearing slides:', error);
    }
  };

  // Poll for updates every 2 seconds when we have placeholders, 5 seconds otherwise
  useEffect(() => {
    fetchSlides(); // Initial load
    
    // Check if any slides are placeholders
    const hasPlaceholders = slides.some((slide: any) => slide.isPlaceholder);
    const pollInterval = hasPlaceholders ? 2000 : 5000;
    
    const interval = setInterval(fetchSlides, pollInterval);
    return () => clearInterval(interval);
  }, [fetchSlides, slides]); // Add slides dependency to adjust polling rate

  // Ensure currentIndex is valid
  useEffect(() => {
    if (currentIndex >= slides.length && slides.length > 0) {
      setCurrentIndex(0);
    }
  }, [slides.length, currentIndex]);

  const currentSlide = slides[currentIndex] || slides[0];

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading slides...</p>
        </div>
      </div>
    );
  }

  if (slides.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🎯</div>
          <h3 className="text-lg font-medium">AI Slide Generator Ready!</h3>
          <p className="text-muted-foreground">Ask for a report or presentation to see slides appear here</p>
          <Button onClick={fetchSlides} variant="outline" size="sm">
            🔄 Refresh
          </Button>
          <div className="text-xs text-muted-foreground">
            Last checked: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-background/50 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Generated Slides</h3>
            <p className="text-sm text-muted-foreground">
              {slides.length} slide{slides.length !== 1 ? 's' : ''} • Updated: {new Date(lastUpdated).toLocaleTimeString()}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={fetchSlides} variant="outline" size="sm">
              🔄
            </Button>

            <Button onClick={clearAllSlides} variant="outline" size="sm" className="text-red-600 hover:text-red-700">
              🗑️
            </Button>
            
            <Button 
              onClick={() => setShowPresentation(true)} 
              variant="outline" 
              size="sm"
              className="flex items-center gap-1"
            >
              <Presentation className="h-4 w-4" />
              Present
            </Button>
            
            <div className="text-sm text-muted-foreground">
              {currentIndex + 1} / {slides.length}
            </div>
          </div>
        </div>
      </div>


      {/* Slide Content */}
      <div className="flex-1 overflow-hidden bg-background">
        {currentSlide ? (
          <iframe
            key={currentSlide.id}
            srcDoc={`<!DOCTYPE html>
            <html>
            <head>
              <meta charset="UTF-8">
              <script src="https://cdn.tailwindcss.com"></script>
              <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
              <style>
                body { 
                  margin: 0; 
                  padding: 0; 
                  overflow: hidden;
                  width: 100%;
                  height: 100%;
                  background: ${resolvedTheme === 'dark' ? '#0f0f0f' : '#ffffff'};
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                .slide-container {
                  width: 100%;
                  height: 100%;
                  max-width: 90vw;
                  max-height: 90vh;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                .slide-content {
                  width: 1920px;
                  height: 1080px;
                  transform: scale(0.4);
                  transform-origin: center center;
                }
              </style>
            </head>
            <body>
              <div class="slide-container">
                <div class="slide-content">
                  ${currentSlide.html}
                </div>
              </div>
            </body>
            </html>`}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin"
          />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p>No slide content available</p>
              <p className="text-sm mt-2">Slide ID: {currentSlide?.id || 'unknown'}</p>
            </div>
          </div>
        )}
      </div>

      {/* Compact Thumbnail Navigation */}
      {slides.length > 1 && (
        <div className="border-t bg-background/50 backdrop-blur">
          <div className="px-2 py-3">
            <div className="flex gap-1 overflow-x-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-400">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`relative flex-shrink-0 w-16 h-12 rounded border overflow-hidden transition-all hover:shadow-sm ${
                    currentIndex === index 
                      ? 'border-primary border-2 shadow-sm' 
                      : 'border-border hover:border-gray-400'
                  }`}
                  title={slide.title || `Slide ${index + 1}`}
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <iframe
                      key={slide.id} 
                      srcDoc={`<!DOCTYPE html>
                      <html>
                      <head>
                        <meta charset="UTF-8">
                        <script src="https://cdn.tailwindcss.com"></script>
                        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
                        <style>
                          body { 
                            margin: 0; 
                            padding: 0; 
                            overflow: hidden;
                            width: 1920px;
                            height: 1080px;
                            background: ${resolvedTheme === 'dark' ? '#0f0f0f' : '#ffffff'};
                          }
                          /* Disable animations in thumbnails */
                          *, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; }
                        </style>
                      </head>
                      <body>
                        ${slide.html}
                      </body>
                      </html>`}
                      className="border-0 pointer-events-none"
                      style={{
                        transform: 'scale(0.08)',
                        transformOrigin: 'top left',
                        width: '1920px',
                        height: '1080px'
                      }}
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs text-center py-0.5">
                    {index + 1}
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Navigation Controls */}
          <div className="px-4 pb-3">
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                disabled={currentIndex === 0}
              >
                ← Previous
              </Button>
              
              <div className="text-sm text-muted-foreground font-medium">
                {currentSlide?.title || (slides.length > 0 ? `Slide ${currentIndex + 1}` : 'No slides')}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentIndex(Math.min(slides.length - 1, currentIndex + 1))}
                disabled={currentIndex === slides.length - 1}
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* Presentation Viewer Modal */}
      {showPresentation && slides.length > 0 && (
        <PresentationViewer
          slides={slides}
          initialSlideIndex={currentIndex}
          onClose={() => setShowPresentation(false)}
          presentationTitle={presentationTitle}
        />
      )}
    </div>
  );
} 