"use client";

import { useEffect, useRef, useState } from "react";
import { appStore } from "@/app/store";
import { useShallow } from "zustand/shallow";
import { ChevronLeft, ChevronRight, Expand, Download, Loader2, PresentationIcon, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { logger } from "@/lib/slides/debug-logger";

export function SlidePreview() {
  const currentSlides = appStore((state) => state.currentSlides);
  const reportMode = appStore((state) => state.reportMode);
  const toggleReportMode = appStore((state) => state.toggleReportMode);
  
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Add console log to debug
  console.log('[SlidePreview] Render with:', {
    reportMode,
    slidesCount: currentSlides.length,
    slides: currentSlides.map(s => ({
      id: s.id,
      type: s.type,
      status: s.status,
      contentLength: s.content?.length,
      contentPreview: s.content?.substring(0, 100)
    })),
    currentSlideIndex,
    currentSlide: currentSlides[currentSlideIndex]
  });

  // Log when component mounts
  useEffect(() => {
    logger.info('SlidePreview', 'Component mounted', {
      initialSlidesCount: currentSlides.length
    });
    
    return () => {
      logger.info('SlidePreview', 'Component unmounting');
    };
  }, []);

  // Auto-advance to new slides as they're generated
  useEffect(() => {
    logger.debug('SlidePreview', 'Slides updated', {
      count: currentSlides.length,
      slides: currentSlides.map(s => ({ 
        id: s.id, 
        type: s.type, 
        status: s.status,
        hasContent: !!s.content 
      }))
    });

    if (currentSlides.length > 0) {
      // Check for stuck slides
      const stuckSlides = currentSlides.filter(s => 
        s.status === 'generating' && 
        s.content && 
        !s.content.includes('AI is generating your slide') &&
        s.content.length > 500
      );
      
      if (stuckSlides.length > 0) {
        console.log('🔧 [SlidePreview] Found stuck slides, fixing...', stuckSlides.map(s => s.id));
        stuckSlides.forEach(slide => {
          appStore.getState().updateSlide(slide.id, { status: 'complete' });
        });
      }
      
      const latestGeneratingIndex = currentSlides.findIndex(
        slide => slide.status === 'generating'
      );
      if (latestGeneratingIndex !== -1) {
        logger.debug('SlidePreview', 'Auto-advancing to generating slide', { index: latestGeneratingIndex });
        setCurrentSlideIndex(latestGeneratingIndex);
      } else {
        // If no generating slide, show the latest complete one
        const latestCompleteIndex = currentSlides.length - 1;
        if (currentSlides[latestCompleteIndex]?.status === 'complete') {
          logger.debug('SlidePreview', 'Auto-advancing to latest complete slide', { index: latestCompleteIndex });
          setCurrentSlideIndex(latestCompleteIndex);
        }
      }
    }
  }, [currentSlides]);

  const currentSlide = currentSlides[currentSlideIndex];

  const handlePrevious = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentSlideIndex < currentSlides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const handleOpenFullscreen = () => {
    // Create a full HTML document with all slides
    const allSlidesHtml = currentSlides
      .filter(slide => slide.status === 'complete')
      .map(slide => slide.content)
      .join('\n<div class="page-break"></div>\n');

    const fullDocument = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Presentation</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    }
    .slide {
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      page-break-after: always;
    }
    .page-break {
      page-break-after: always;
      height: 0;
    }
    @media print {
      .slide {
        width: 100%;
        height: 100%;
      }
    }
  </style>
</head>
<body>
  ${allSlidesHtml}
</body>
</html>`;

    const newWindow = window.open('', '_blank');
    if (newWindow) {
      newWindow.document.write(fullDocument);
      newWindow.document.close();
    }
  };

  const handleExportPPTX = async () => {
    setIsExporting(true);
    try {
      // Collect all slide data for the export_deck tool
      const completedSlides = currentSlides.filter(s => s.status === 'complete');
      
      if (completedSlides.length === 0) {
        console.error('No completed slides to export');
        return;
      }

      // Always use create_presentation for now since export_deck expects slides in memory storage
      // which AI-generated slides might not be in
      console.log('Using create_presentation for export');
      const response = await fetch('/api/mcp-tool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          server: 'slide-generator',
          tool: 'create_presentation',
          arguments: {
            title: 'Presentation',
            slides: completedSlides.map(slide => ({
              type: slide.type || 'content',
              data: slide.data || { title: 'Slide', content: slide.content || '' },
              html: slide.content  // Pass the HTML content directly
            })),
            context: {
              presentationType: 'portfolio_report',
              company: 'Tower360',
              author: 'Tower360 AI Assistant'
            },
            filename: `presentation-${Date.now()}`
          }
        })
      });

      if (response.ok) {
        const result = await response.json();
        
        // Parse the MCP response
        if (result.content && Array.isArray(result.content) && result.content[0]?.text) {
          try {
            const exportData = JSON.parse(result.content[0].text);
            if (exportData.success && exportData.downloadLink) {
              // Trigger download
              const link = document.createElement('a');
              link.href = exportData.downloadLink;
              link.download = exportData.filename || 'presentation.pptx';
              link.click();
            } else if (exportData.error) {
              console.error('Export error:', exportData.error);
            }
          } catch (e) {
            console.error('Failed to parse export response:', e);
          }
        }
      }
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  if (currentSlides.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-muted/20 rounded-lg border-2 border-dashed">
        <div className="text-center text-muted-foreground">
          <PresentationIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">🚀 AI Slide Generator Ready!</p>
          <p className="text-sm mt-1">Ask for a report or presentation to see slides appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-4 p-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrevious}
            disabled={currentSlideIndex === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            {currentSlideIndex + 1} / {currentSlides.length}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            disabled={currentSlideIndex === currentSlides.length - 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenFullscreen}
            disabled={currentSlides.filter(s => s.status === 'complete').length === 0}
          >
            <Expand className="h-4 w-4 mr-1" />
            Full View
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportPPTX}
            disabled={currentSlides.filter(s => s.status === 'complete').length === 0 || isExporting}
          >
            {isExporting ? (
              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-1" />
            )}
            Export PPTX
          </Button>
        </div>
      </div>

      {/* Slide Preview */}
      <div 
        ref={previewRef}
        className={cn(
          "flex-1 rounded-lg shadow-lg",
          "relative"
        )}
        style={{ minHeight: '600px', overflow: 'hidden', backgroundColor: '#f8f9fa' }}
      >
        {currentSlide ? (
          currentSlide.status === 'generating' ? (
            <div 
              className="w-full h-full"
              style={{ position: 'absolute', inset: 0 }}
              dangerouslySetInnerHTML={{ __html: currentSlide.content }}
            />
          ) : currentSlide.status === 'complete' ? (
            <>
              {console.log('[SlidePreview] Rendering complete slide:', {
                id: currentSlide.id,
                contentLength: currentSlide.content?.length,
                contentPreview: currentSlide.content?.substring(0, 200)
              })}
              {currentSlide.content && currentSlide.content.trim() ? (
                <iframe
                  srcDoc={`<!DOCTYPE html>
                  <html>
                  <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <script src="https://cdn.tailwindcss.com"></script>
                    <style>
                      body { margin: 0; padding: 0; overflow: hidden; }
                    </style>
                  </head>
                  <body>
                    ${currentSlide.content}
                  </body>
                  </html>`}
                  className="w-full h-full border-0"
                  style={{ position: 'absolute', inset: 0, zIndex: 1 }}
                  sandbox="allow-scripts allow-same-origin"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center">
                    <p className="text-lg">No slide content available</p>
                    <p className="text-sm mt-2">Content length: {currentSlide.content?.length || 0}</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Slide pending...
            </div>
          )
        ) : null}
      </div>

      {/* Slide Thumbnails */}
      <div className="flex gap-2 overflow-x-auto overflow-y-hidden py-2 max-h-32">
        {currentSlides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlideIndex(index)}
            className={cn(
              "relative flex-shrink-0 w-32 h-24 rounded border-2 overflow-hidden",
              "transition-all hover:shadow-md",
              currentSlideIndex === index ? "border-primary" : "border-border",
              slide.status === 'generating' && "animate-pulse"
            )}
          >
            {slide.status === 'complete' ? (
              <iframe
                srcDoc={`<!DOCTYPE html>
                <html>
                <head>
                  <meta charset="UTF-8">
                  <script src="https://cdn.tailwindcss.com"></script>
                  <style>
                    body { margin: 0; padding: 0; transform: scale(0.25); transform-origin: top left; width: 400%; height: 400%; }
                  </style>
                </head>
                <body>
                  ${slide.content}
                </body>
                </html>`}
                className="w-full h-full border-0 pointer-events-none"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                {slide.status === 'generating' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <span className="text-xs text-muted-foreground">Pending</span>
                )}
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-background/80 text-xs px-1 py-0.5">
              Slide {index + 1}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}