"use client";

import { Settings } from "lucide-react";
import { Switch } from "ui/switch";
import { Label } from "ui/label";
import { useToolDisplaySettings } from "@/hooks/use-tool-display-settings";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "ui/popover";
import { Button } from "ui/button";

export function ToolDisplaySettings() {
  const { settings, toggleCombineTools } = useToolDisplaySettings();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4" />
          <span className="sr-only">Tool Display Settings</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Tool Display Settings</h4>
            <p className="text-sm text-muted-foreground">
              Customize how tool invocations are displayed in the chat
            </p>
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="combine-tools" className="flex flex-col space-y-1">
                <span>Combine consecutive tools</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Only show the last tool when multiple tools are used in sequence
                </span>
              </Label>
              <Switch
                id="combine-tools"
                checked={settings.combineConsecutiveTools}
                onCheckedChange={toggleCombineTools}
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
