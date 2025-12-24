import { NextRequest, NextResponse } from "next/server";
import { appStore } from "@/app/store";
import { slideOrchestrator } from "@/lib/slides/orchestrator";

export async function GET(request: NextRequest) {
  const state = appStore.getState();
  
  return NextResponse.json({
    reportMode: state.reportMode,
    slidesCount: state.currentSlides.length,
    slides: state.currentSlides.map(s => ({
      id: s.id,
      type: s.type,
      status: s.status,
      hasContent: !!s.content,
      contentLength: s.content?.length || 0
    })),
    orchestratorStatus: slideOrchestrator.getStatus()
  });
}