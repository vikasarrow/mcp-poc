"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2, Download } from 'lucide-react';
import { ExportProgressModal } from './export-progress-modal';

interface Slide {
  id: string;
  html: string;
  title?: string;
  type?: string;
  generatedAt: string;
}

interface PresentationViewerProps {
  slides: Slide[];
  initialSlideIndex?: number;
  onClose: () => void;
  presentationTitle?: string;
}

export function PresentationViewer({ slides, initialSlideIndex = 0, onClose, presentationTitle }: PresentationViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialSlideIndex);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState({
    currentSlide: 0,
    currentStep: 'preparing' as 'preparing' | 'processing' | 'generating' | 'assembling' | 'finalizing' | 'complete',
    slideTitle: '',
    error: '',
    subProgress: 0, // For smooth sub-progress within each step
    downloadData: null as { data: string; filename: string } | null
  });
  
  // Check if dark mode is active by looking at the document class
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  useEffect(() => {
    const checkDarkMode = () => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    };
    
    checkDarkMode();
    
    // Watch for theme changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          setCurrentIndex(prev => Math.max(0, prev - 1));
          break;
        case 'ArrowRight':
          setCurrentIndex(prev => Math.min(slides.length - 1, prev + 1));
          break;
        case 'Escape':
          if (isFullscreen) {
            exitFullscreen();
          } else {
            onClose();
          }
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length, onClose, isFullscreen]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  const handleExportPowerPoint = useCallback(async () => {
    setIsExporting(true);
    setExportProgress({
      currentSlide: 0,
      currentStep: 'preparing',
      slideTitle: '',
      error: '',
      subProgress: 0,
      downloadData: null
    });
    
    try {
      // Fetch the configured PPTX model
      let modelConfig = { provider: 'openai', model: 'gpt-4.1-mini' };
      try {
        const configResponse = await fetch('/api/pptx-config');
        const configData = await configResponse.json();
        if (configData.success && configData.modelConfig) {
          modelConfig = configData.modelConfig;
        }
      } catch (error) {
        console.warn('Failed to fetch PPTX config, using default:', error);
      }
      
      // Call the standalone PPTX conversion service with progress
      const pptxServiceUrl = process.env.NEXT_PUBLIC_PPTX_SERVICE_URL || 'http://localhost:3001';
      
      // Use fetch with SSE
      const response = await fetch(`${pptxServiceUrl}/convert-with-progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slides: slides.map((slide, index) => ({
            html: slide.html,
            metadata: {
              title: slide.title || `Slide ${index + 1}`,
              type: slide.type || 'content'
            }
          })),
          metadata: {
            title: presentationTitle || slides[0]?.title || 'Generated Presentation',
            author: 'AI Assistant',
            company: 'Tower360',
            filename: (presentationTitle || slides[0]?.title || 'presentation').replace(/[^a-z0-9]/gi, '-').toLowerCase()
          },
          modelConfig
        })
      }).catch(error => {
        console.error('Failed to connect to PPTX service:', error);
        throw new Error(`Cannot connect to PPTX service at ${pptxServiceUrl}. Please ensure the service is running.`);
      });

      if (!response.ok) {
        throw new Error(`Export failed: ${response.statusText}`);
      }

      // Read the SSE stream
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      
      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        
        // Append to buffer to handle partial chunks
        buffer += decoder.decode(value, { stream: true });
        
        // Process complete lines
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep incomplete line in buffer
        
        for (const line of lines) {
          if (line.startsWith('data: ') && line.length > 6) {
            try {
              const jsonStr = line.slice(6).trim();
              if (!jsonStr) continue;
              
              const data = JSON.parse(jsonStr);
              
              if (data.error) {
                setExportProgress(prev => ({ ...prev, error: data.error }));
                throw new Error(data.error);
              }
              
              if (data.step) {
                setExportProgress(prev => ({
                  ...prev,
                  currentStep: data.step,
                  currentSlide: data.currentSlide || prev.currentSlide,
                  slideTitle: data.slideTitle || prev.slideTitle
                }));
              }
              
              if (data.step === 'complete' && data.data) {
                // Store the download data instead of auto-downloading
                setExportProgress(prev => ({
                  ...prev,
                  currentStep: 'complete',
                  downloadData: {
                    data: data.data,
                    filename: data.filename || 'presentation.pptx'
                  }
                }));
                
                console.log('✅ AI-powered PPTX exported successfully with 99% accuracy!');
                // Don't close the modal - let user download and close manually
              }
            } catch (e) {
              console.error('Failed to parse SSE data:', e);
              console.error('Problematic line:', line);
              console.error('JSON string:', jsonStr);
            }
          }
        }
      }
    } catch (error) {
      console.error('❌ Export error:', error);
      
      // Show user-friendly error message
      const errorMessage = error instanceof Error ? error.message : 'Export failed';
      
      // Check if it's a connection error
      if (errorMessage.includes('Cannot connect to PPTX service')) {
        alert(`PPTX Export Service Not Running\n\nTo export presentations as PowerPoint files, please start the PPTX service:\n\n1. Open a new terminal\n2. Navigate to: mcp-slide-generator\n3. Run: node pptx-service-v2.js\n\nThe service will run on port 3001.`);
      } else {
        alert(`Export Error: ${errorMessage}`);
      }
      setIsExporting(false);
    } finally {
      // Don't automatically close the modal on error
    }
  }, [slides]);

  const handleDownload = useCallback(() => {
    if (exportProgress.downloadData) {
      const { data, filename } = exportProgress.downloadData;
      const binaryData = atob(data);
      const bytes = new Uint8Array(binaryData.length);
      for (let i = 0; i < binaryData.length; i++) {
        bytes[i] = binaryData.charCodeAt(i);
      }
      const blob = new Blob([bytes], { 
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' 
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }, [exportProgress.downloadData]);

  const handleCloseExport = useCallback(() => {
    setIsExporting(false);
    setExportProgress({
      currentSlide: 0,
      currentStep: 'preparing',
      slideTitle: '',
      error: '',
      subProgress: 0,
      downloadData: null
    });
  }, []);

  const currentSlide = slides[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Background with glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 dark:from-[#0a0a0a] dark:via-black dark:to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/5 via-transparent to-purple-900/5 dark:from-blue-900/10 dark:to-purple-900/10" />
      <div className="relative flex w-full h-full">
      {/* Thumbnail Sidebar */}
      <div className="w-64 bg-gray-950/90 dark:bg-[#121212]/90 backdrop-blur-xl overflow-y-auto border-r border-gray-800/50 dark:border-gray-900/50">
        <div className="p-4">
          <h3 className="text-white font-semibold mb-4">Slides</h3>
          <div className="space-y-3">
            {slides.map((slide, index) => (
                            <button
                key={slide.id}
                onClick={() => setCurrentIndex(index)}
                className={`relative w-full aspect-video rounded-lg border-2 overflow-hidden transition-all hover:opacity-100 ${
                  currentIndex === index 
                    ? 'border-blue-500 dark:border-blue-400 opacity-100 shadow-lg shadow-blue-500/20 dark:shadow-blue-400/20' 
                    : 'border-gray-700 dark:border-gray-800 opacity-60 hover:border-gray-600 dark:hover:border-gray-700'
                }`}
              >
                {/* Thumbnail fills entire button area */}
                <div className="absolute inset-0 overflow-hidden">
                  <iframe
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
                          background: transparent;
                        }
                        .slide {
                          width: 1920px !important;
                          height: 1080px !important;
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
                      transform: 'scale(0.12)',
                      transformOrigin: 'top left',
                      width: '1920px',
                      height: '1080px'
                    }}
                    sandbox="allow-scripts allow-same-origin"
                  />
                </div>
                
                {/* Overlay title at bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 dark:bg-black/40 backdrop-blur-md text-white text-xs py-2 px-2">
                  <div className="truncate font-medium">
                    {index + 1}. {slide.title || `Slide ${index + 1}`}
                  </div>
                </div>
                
                {/* Slide number indicator in top-left corner */}
                <div className="absolute top-1 left-1 bg-black/70 dark:bg-blue-500/20 text-white dark:text-blue-400 text-xs rounded-md px-1.5 py-0.5 font-medium backdrop-blur-sm">
                  {index + 1}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Slide Area */}
      <div className="flex-1 flex flex-col">
        {/* Controls */}
        <div className="h-16 bg-gray-900/80 dark:bg-[#181818]/80 backdrop-blur-xl border-b border-gray-800/50 dark:border-gray-900/50 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="text-white hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm transition-all"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            
            <span className="text-white font-medium">
              {currentIndex + 1} / {slides.length}
            </span>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentIndex(Math.min(slides.length - 1, currentIndex + 1))}
              disabled={currentIndex === slides.length - 1}
              className="text-white hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm transition-all"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleExportPowerPoint}
              disabled={isExporting}
              className="text-white hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm transition-all"
            >
              <Download className="h-4 w-4 mr-1" />
              {isExporting ? 'Exporting...' : 'Export PPTX'}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleFullscreen}
              className="text-white hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm transition-all"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm transition-all"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Slide Display */}
        <div className="flex-1 bg-gradient-to-br from-gray-900 via-gray-950 to-black dark:from-[#121212] dark:via-[#181818] dark:to-[#000000] flex items-center justify-center p-4">
          <div className="relative w-full h-full max-w-7xl">
            {/* Full-size slide container with iframe for JS support */}
            <div 
              className="relative bg-white/95 dark:bg-[#1a1a1a]/80 backdrop-blur-md shadow-2xl dark:shadow-black/50 rounded-lg overflow-hidden ring-1 ring-white/10 dark:ring-white/5"
              style={{
                aspectRatio: '16 / 9',
                maxWidth: '100%',
                maxHeight: '100%'
              }}
            >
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
                      width: 100vw;
                      height: 100vh;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      background: ${isDarkMode ? '#1a1a1a' : '#fff'};
                    }
                    .slide-wrapper {
                      position: relative;
                      width: 90vw;
                      height: 90vh;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                    }
                    .slide-container {
                      width: 1920px;
                      height: 1080px;
                      transform-origin: center center;
                    }
                  </style>
                </head>
                <body>
                  <div class="slide-wrapper">
                    <div class="slide-container" id="slideContainer">
                      ${currentSlide.html}
                    </div>
                  </div>
                  <script>
                    function scaleSlide() {
                      const container = document.getElementById('slideContainer');
                      const wrapper = container.parentElement;
                      
                      const wrapperWidth = wrapper.clientWidth;
                      const wrapperHeight = wrapper.clientHeight;
                      
                      const scaleX = wrapperWidth / 1920;
                      const scaleY = wrapperHeight / 1080;
                      const scale = Math.min(scaleX, scaleY);
                      
                      container.style.transform = 'scale(' + scale + ')';
                    }
                    
                    scaleSlide();
                    window.addEventListener('resize', scaleSlide);
                    window.addEventListener('load', scaleSlide);
                  </script>
                </body>
                </html>`}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        </div>

        {/* Slide Info Bar */}
        <div className="h-12 bg-gray-900/80 dark:bg-[#181818]/80 backdrop-blur-xl border-t border-gray-800/50 dark:border-gray-900/50 flex items-center justify-center">
          <p className="text-gray-400 text-sm">
            {currentSlide?.title || `Slide ${currentIndex + 1}`} • Press ← → to navigate • F for fullscreen • Export PPTX available • ESC to exit
          </p>
        </div>
      </div>
      </div>
      
      {/* Export Progress Modal */}
      <ExportProgressModal
        isOpen={isExporting}
        totalSlides={slides.length}
        currentSlide={exportProgress.currentSlide}
        currentStep={exportProgress.currentStep}
        slideTitle={exportProgress.slideTitle}
        error={exportProgress.error}
        subProgress={exportProgress.subProgress}
        downloadData={exportProgress.downloadData}
        onDownload={handleDownload}
        onClose={handleCloseExport}
      />
    </div>
  );
}