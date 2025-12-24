"use client";

import { appStore } from "@/app/store";
import { useShallow } from "zustand/shallow";
import { Button } from "@/components/ui/button";

export function SlideDebugPanel() {
  const [reportMode, currentSlides] = appStore(
    useShallow((state) => [state.reportMode, state.currentSlides])
  );

  if (!reportMode) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-background border rounded-lg shadow-lg p-4 max-w-sm z-50">
      <h3 className="font-semibold mb-2">Slide Debug Info</h3>
      <div className="text-sm space-y-1">
        <p>Report Mode: {reportMode ? 'ON' : 'OFF'}</p>
        <p>Total Slides: {currentSlides.length}</p>
        {currentSlides.map((slide, idx) => (
          <div key={slide.id} className="border-t pt-1 mt-1">
            <p className="font-mono text-xs">#{idx + 1} {slide.id}</p>
            <p>Status: <span className={slide.status === 'complete' ? 'text-green-600' : 'text-yellow-600'}>{slide.status}</span></p>
            <p>Type: {slide.type}</p>
            <p>Content: {slide.content ? `${slide.content.length} chars` : 'No content'}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            console.log('Current slides state:', currentSlides);
            currentSlides.forEach((slide, idx) => {
              console.log(`Slide ${idx + 1}:`, {
                ...slide,
                contentPreview: slide.content?.substring(0, 200) + '...'
              });
            });
          }}
        >
          Log to Console
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => appStore.getState().clearSlides()}
        >
          Clear All Slides
        </Button>
      </div>
    </div>
  );
}