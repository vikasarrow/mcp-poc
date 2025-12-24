import { Button } from "ui/button";
import { MessageCircleDashed } from "lucide-react";
import { useRouter } from "next/navigation";
import { generateUUID } from "lib/utils";
import { DemoOnly } from "./demo-wrapper";
import { ToolInvocationInterceptor } from "@/lib/slides/tool-invocation-interceptor";

export function NewChatButton() {
  const router = useRouter();

  const handleNewChat = async () => {
    // Clear slides when starting a new chat
    try {
      await fetch('/api/clear-slides', { method: 'POST' });
      // Also clear the tracking sets
      ToolInvocationInterceptor.clearTracking();
    } catch (error) {
      console.error('Failed to clear slides:', error);
    }
    
    const newThreadId = generateUUID();
    router.push(`/chat/${newThreadId}`);
  };

  return (
    <DemoOnly>
      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={handleNewChat}
          variant="outline"
          className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 shadow-lg"
        >
          <MessageCircleDashed className="w-4 h-4" />
          NEW CHAT
        </Button>
      </div>
    </DemoOnly>
  );
} 