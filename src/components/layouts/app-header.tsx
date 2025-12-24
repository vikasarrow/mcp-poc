"use client";

import { useSidebar } from "ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "ui/tooltip";
import { Toggle } from "ui/toggle";
import { ChevronDown, MoonStar, PanelLeft, Sun, Settings2, Presentation } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Button } from "ui/button";
import { Separator } from "ui/separator";
import Image from 'next/image';

import { useMemo } from "react";
import { useMounted } from "@/hooks/use-mounted";
import { ThreadDropdown } from "../thread-dropdown";
import { appStore } from "@/app/store";
import { usePathname } from "next/navigation";
import { HideInDemo } from "../demo-wrapper";


function ThreadDropdownComponent() {
  const currentThread = appStore((state) => state.getCurrentThread());
  if (!currentThread) return null;
  return (
    <ThreadDropdown
      threadId={currentThread.id}
      beforeTitle={currentThread.title}
    >
      <div className="text-sm text-muted-foreground hover:text-foreground cursor-pointer flex gap-1 items-center px-2 py-1 rounded-md hover:bg-accent">
        <span className="truncate whitespace-nowrap overflow-hidden max-w-60 lg:max-w-80">
          {currentThread.title}
        </span>
        <ChevronDown size={14} />
      </div>
    </ThreadDropdown>
  );
}

export function AppHeader() {
  const { toggleSidebar } = useSidebar();
  const { theme, setTheme } = useTheme();
  const currentPaths = usePathname();

  const componentByPage = useMemo(() => {
    if (currentPaths.startsWith("/chat/")) {
      return <ThreadDropdownComponent />;
    }
  }, [currentPaths]);

  const isMounted = useMounted();

  const icon = useMemo(() => {
    return theme === "dark" ? <Sun /> : <MoonStar />;
  }, [theme]);

  // Tower 360 logo for header
  const Tower360Logo = () => (
    <Image src="/t360-ai-agent.png" alt="Tower 360 Logo" width={28} height={28} className="mr-2" />
  );

  return (
    <header className="sticky top-0 z-50 flex items-center px-2 py-1">
      <div className="flex items-center mr-3">
        <Tower360Logo />
        <span className="font-bold text-xl tracking-tight">t360 Agent</span>
      </div>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Toggle aria-label="Toggle sidebar" onClick={toggleSidebar}>
              <PanelLeft />
            </Toggle>
          </TooltipTrigger>
          <TooltipContent align="start" side="bottom">
            <p>Toggle Sidebar</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      {componentByPage && (
        <>
          <div className="w-1 h-4">
            <Separator orientation="vertical" />
          </div>
          {componentByPage}
        </>
      )}
      <span className="ml-auto" />
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Link href="/presentations">
              <Button variant="ghost" size="icon">
                <Presentation className="h-5 w-5" />
              </Button>
            </Link>
          </TooltipTrigger>
          <TooltipContent>
            <p>My Presentations</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Link href="/slide-settings">
              <Button variant="ghost" size="icon">
                <Settings2 className="h-5 w-5" />
              </Button>
            </Link>
          </TooltipTrigger>
          <TooltipContent>
            <p>Slide Agent Settings</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {isMounted && icon}
      </Button>
    </header>
  );
}
