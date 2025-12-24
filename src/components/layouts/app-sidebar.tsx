"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "ui/sidebar";
import useSWR from "swr";

import Link from "next/link";
import Image from 'next/image';
import { appStore } from "@/app/store";
import { useShallow } from "zustand/shallow";

import { handleErrorWithToast } from "ui/shared-toast";
import { selectThreadListByUserIdAction } from "@/app/api/chat/actions";
import { cn } from "lib/utils";

import { AppSidebarThreads } from "./app-sidebar-threads";
import { ClientSelector } from "@/components/ui/client-selector";

export function AppSidebar() {
  const { open } = useSidebar();

  const [storeMutate] = appStore(
    useShallow((state) => [state.mutate]),
  );

  const { data: threadList, isLoading } = useSWR(
    "threads",
    selectThreadListByUserIdAction,
    {
      onError: handleErrorWithToast,
      fallbackData: [],
      onSuccess: (data) => storeMutate({ threadList: data }),
    },
  );



  return (
    <Sidebar collapsible="offcanvas">
      <SidebarRail />
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-0.5">
            <SidebarMenuButton asChild>
              <Link href="/" className="flex items-center">
                <Image src="/t360-ai-agent.png" alt="Tower 360 Logo" width={20} height={20} className="mr-2 inline-block align-middle flex-shrink-0" />
                <h4 className="font-bold inline-block align-middle mr-1.5 flex-shrink-0">t360 Agent</h4>
                {/* Changed to "Experimental" with amber/orange color scheme */}
                <span className="inline-block px-1.5 py-0.5 rounded-md bg-amber-500 text-white text-xs font-semibold tracking-wide align-middle flex-shrink-0">
                  Experimental
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="mt-6">
        <div className="px-4 mb-3">
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/">
                <SidebarMenuButton
                  className="border border-dashed border-ring/80 font-semibold"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle-dashed"><path d="M12 20h.01"/><path d="M19.07 4.93a10 10 0 0 0-14.14 0"/><path d="M22 12a9.94 9.94 0 0 0-.93-4.07"/><path d="M4.93 19.07A10 10 0 0 0 12 22"/><path d="M2 12c0 1.43.3 2.79.84 4.02"/><path d="M12 2c1.43 0 2.79.3 4.02.84"/><path d="M20.49 17.37A9.96 9.96 0 0 0 22 12"/><path d="M12 22a9.96 9.96 0 0 0 4.07-.93"/><path d="M3.51 6.63A9.96 9.96 0 0 0 2 12"/></svg>
                  <span>New Chat</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
        
        {/* Client Selector */}
        <div className="px-4 mt-3 mb-5">
          <ClientSelector />
        </div>
        
        {/* Separator */}
        <div className="w-full px-4 mt-4">
          <div className="w-full h-1 border-t border-dashed" />
        </div>
        <AppSidebarThreads isLoading={isLoading} threadList={threadList} />
      </SidebarContent>
      <SidebarFooter className="border-t border-dashed">
        {/* Overriding user email display */}
        <div className="w-full flex items-center px-4 py-2">
          <span className="text-xs text-muted-foreground truncate">sameer.pallav@tower360.co</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
