"use client";

import { appStore } from "@/app/store";
import { Button } from "@/components/ui/button";
import { Presentation, X } from "lucide-react";

export function ManualReportToggle() {
  const reportMode = appStore((state) => state.reportMode);
  const currentSlides = appStore((state) => state.currentSlides);
  const toggleReportMode = appStore((state) => state.toggleReportMode);
  
  const fixStuckSlides = () => {
    const slides = appStore.getState().currentSlides;
    console.log('🔧 Manual fix triggered, checking slides:', slides);
    
    slides.forEach(slide => {
      if (slide.status === 'generating') {
        console.log('🔧 Fixing stuck slide:', slide.id);
        appStore.getState().updateSlide(slide.id, { status: 'complete' });
      }
    });
  };
  
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        variant={reportMode ? "destructive" : "default"}
        size="sm"
        onClick={() => {
          console.log('🔄 Manual toggle report mode from:', reportMode, 'to:', !reportMode);
          toggleReportMode();
          if (!reportMode) {
            // When turning on, also fix any stuck slides
            setTimeout(fixStuckSlides, 100);
          }
        }}
        className="shadow-lg"
      >
        {reportMode ? (
          <>
            <X className="h-4 w-4 mr-2" />
            Hide Slides ({currentSlides.length})
          </>
        ) : (
          <>
            <Presentation className="h-4 w-4 mr-2" />
            Show Slides ({currentSlides.length})
          </>
        )}
      </Button>
    </div>
  );
}