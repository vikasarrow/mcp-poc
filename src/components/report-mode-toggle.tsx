"use client";

import { appStore } from "@/app/store";
import { PresentationIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShallow } from "zustand/shallow";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ReportModeToggle() {
  const [reportMode, toggleReportMode] = appStore(
    useShallow((state) => [state.reportMode, state.toggleReportMode])
  );

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={reportMode ? "default" : "outline"}
            size="icon"
            className="h-8 w-8"
            onClick={toggleReportMode}
          >
            <PresentationIcon className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{reportMode ? "Exit Report Mode" : "Enter Report Mode"}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}