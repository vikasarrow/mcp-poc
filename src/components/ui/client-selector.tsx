"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { appStore, CLIENTS } from "@/app/store";

export function ClientSelector() {
  const selectedClientId = appStore((state) => state.selectedClientId);
  const setSelectedClientId = appStore((state) => state.setSelectedClientId);

  const selectedClientName = React.useMemo(() => {
    return CLIENTS.find((client) => client.id === selectedClientId)?.name;
  }, [selectedClientId]);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="text-xs font-medium text-muted-foreground ml-0.5">
        Client Context
      </div>
      <Select value={selectedClientId ?? ""} onValueChange={setSelectedClientId}>
        <SelectTrigger className="w-full border border-dashed bg-background hover:bg-accent/30 transition-colors">
          <SelectValue placeholder="Select Client...">
            {selectedClientName ?? "Select Client..."}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="max-h-[300px]">
          {CLIENTS.map((client) => (
            <SelectItem key={client.id} value={client.id}>
              {client.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
