"use client";

import { Button } from "@/components/ui/button";
import { slideOrchestrator } from "@/lib/slides/orchestrator";
import { appStore } from "@/app/store";
import { SlidePreview } from "@/components/slide-preview";
import { DebugPanel } from "@/components/debug-panel";
import { logger } from "@/lib/slides/debug-logger";

export default function TestSlidesPage() {
  const handleTestPresentation = () => {
    logger.info('TestPage', 'Starting test presentation');
    
    // Enable report mode
    appStore.getState().mutate({ reportMode: true });
    
    // Start presentation
    slideOrchestrator.startPresentation({
      title: "Test Portfolio Report",
      presentationType: "portfolio_report",
      company: "Tower360",
      author: "Test User"
    });
    
    // Add slides with delay
    setTimeout(() => {
      logger.info('TestPage', 'Adding title slide');
      slideOrchestrator.queueSlide({
        type: 'title',
        title: 'Test Portfolio Report',
        content: {
          subtitle: 'Q4 2024 Performance',
          author: 'Tower360 AI',
          date: new Date().toLocaleDateString()
        }
      });
    }, 100);
    
    setTimeout(() => {
      logger.info('TestPage', 'Adding metrics slide');
      slideOrchestrator.queueSlide({
        type: 'metrics',
        title: 'Key Performance Metrics',
        content: {
          revenue: { value: 5200000, unit: '€' },
          occupancyRate: { value: 92, unit: '%' },
          noi: { value: 3800000, unit: '€' }
        }
      });
    }, 1000);
    
    setTimeout(() => {
      logger.info('TestPage', 'Adding content slide');
      slideOrchestrator.queueSlide({
        type: 'content',
        title: 'Summary',
        content: {
          points: [
            'Revenue increased by 15% YoY',
            'Occupancy rate maintained above 90%',
            'Strong NOI performance'
          ]
        }
      });
    }, 2000);
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold mb-4">Slide Generation Test</h1>
        <Button onClick={handleTestPresentation}>
          Generate Test Presentation
        </Button>
      </div>
      
      <div className="flex-1 flex">
        <SlidePreview />
      </div>
      
      <DebugPanel />
    </div>
  );
}