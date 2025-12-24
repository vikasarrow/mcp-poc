"use client";

import ChatBot from "@/components/chat-bot";
import { generateUUID } from "lib/utils";
import { ToolInvocationInterceptor } from "@/lib/slides/tool-invocation-interceptor";
import { useEffect } from "react";

export default function HomePage() {
  const id = generateUUID();
  
  useEffect(() => {
    // Clear slides when loading home page (new chat)
    const clearSlides = async () => {
      try {
        await fetch('/api/clear-slides', { method: 'POST' });
        ToolInvocationInterceptor.clearTracking();
      } catch (error) {
        console.error('Failed to clear slides:', error);
      }
    };
    
    clearSlides();
  }, []);
  
  return <ChatBot initialMessages={[]} threadId={id} key={id} />;
}
