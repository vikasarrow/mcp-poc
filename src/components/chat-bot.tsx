"use client";

import type { UIMessage } from "ai";
import { useChat } from "@ai-sdk/react";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PromptInput from "./prompt-input";
import clsx from "clsx";
import { appStore } from "@/app/store";
import { generateUUID } from "lib/utils";
import { PreviewMessage, ThinkingMessage } from "./message";
import { Greeting } from "./greeting";
import { ErrorMessage } from "./error-message";
import { NewChatButton } from "./new-chat-button";
import logger from "logger";
import { useShallow } from "zustand/shallow";
import { SimpleSlidePreview } from "./simple-slide-preview";
import { ReportModeToggle } from "./report-mode-toggle";
import { ResponseInterceptor } from "@/lib/slides/response-interceptor";
import { slideDataCollector, SlideDataCollector } from "@/lib/slides/data-collector";

import { ToolInvocationInterceptor } from "@/lib/slides/tool-invocation-interceptor";
import { slideWatcher } from "@/lib/slides/slide-watcher";

type Props = {
  threadId: string;
  initialMessages: Array<UIMessage>;
  selectedChatModel?: string;
};

export default function ChatBot({ threadId, initialMessages }: Props) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<Error | null>(null);
  const [lastUserMessage, setLastUserMessage] = useState<string | null>(null);

  const [appStoreMutate, model, activeTool, selectedClientId, selectedPromptVersion, reportMode] = appStore(
    useShallow((state) => [
      state.mutate,
      state.model,
      state.activeTool,
      state.selectedClientId,
      state.selectedPromptVersion,
      state.reportMode,
    ]),
  );

  const {
    messages,
    input,
    setInput,
    append,
    status,
    reload,
    setMessages,
    stop,
  } = useChat({
    id: threadId,
    api: "/api/chat",
    body: { 
      id: threadId, 
      model, 
      activeTool, 
      clientId: selectedClientId,
      promptVersion: selectedPromptVersion
    },
    initialMessages: initialMessages,
    sendExtraMessageFields: true,
    generateId: generateUUID,
    experimental_throttle: 100,
    onFinish: () => {
      mutate("threads");
      if (!threadId) {
        router.push(`/chat/${threadId}`);
      }
    },
    onError: (error) => {
      logger.error(error);
      // Store the error instead of showing a toast
      setError(error);
      // Don't show the toast as we'll display a custom error message
      // toast.error(error.message || "An error occured, please try again!");
    },
  });

  const isLoading = useMemo(
    () => status === "streaming" || status === "submitted",
    [status],
  );

  // Custom append handler for report mode
  const handleAppend = useCallback(async (message: any) => {
    const userText = typeof message.content === 'string' 
      ? message.content 
      : message.parts?.find((p: any) => p.type === 'text')?.text || '';
    
    // Check if this is a report request
    if (ResponseInterceptor.checkForReportRequest(userText)) {
      // Enable report mode
      if (!reportMode) {
        appStore.getState().toggleReportMode();
      }
      
      // Extract context and start collection
      const context = ResponseInterceptor.extractPresentationContext(userText);
      slideDataCollector.startCollection({
        ...context,
        company: 'Tower360',
        author: 'AI Assistant'
      });
    }
    
    // Proceed with normal append
    return append(message);
  }, [append, reportMode]);
  
  // Function to handle retry when an error occurs
  const handleRetry = useCallback(() => {
    // Clear the error state
    setError(null);
    
    // Find the last user message from the messages array
    const lastUserMsg = [...messages].reverse().find(msg => msg.role === "user");
    
    if (lastUserMsg) {
      // If we have the full message object with parts, use it directly
      if (lastUserMsg.parts && lastUserMsg.parts.length > 0) {
        // Resend with the complete message structure
        handleAppend({
          role: "user",
          content: "", // Content will be in parts
          parts: lastUserMsg.parts
        });
      } else if (typeof lastUserMsg.content === "string" && lastUserMsg.content) {
        // Fallback to simple content string if parts aren't available
        handleAppend({
          role: "user",
          content: lastUserMsg.content
        });
      } else if (lastUserMessage) {
        // Last resort - use the stored lastUserMessage if available
        handleAppend({
          role: "user",
          content: lastUserMessage
        });
      } else {
        // If all else fails, just reload the current chat
        reload();
      }
    } else {
      // If no user message found, just reload
      reload();
    }
  }, [messages, lastUserMessage, handleAppend, reload]);

  const isInitialThreadEntry = useMemo(
    () =>
      initialMessages.length > 0 &&
      initialMessages.at(-1)?.id === messages.at(-1)?.id,
    [initialMessages, messages],
  );

  const spaceClass = "min-h-[55dvh]";

  const needSpaceClass = useCallback(
    (index: number) => {
      if (isInitialThreadEntry || index != messages.length - 1) return false;
      const message = messages[index];
      if (message.role === "user") return false;
      return true;
    },
    [messages],
  );

  useEffect(() => {
    appStoreMutate({ currentThreadId: threadId });
    
    // Start slide watcher
    slideWatcher.start();
    
    // Optionally update clientId if it changes while on this page, 
    // though typically it's set via sidebar interaction.
    // If needed, you could add logic here or ensure useChat re-initializes
    // if clientId changes, but for now, passing it in body is the main goal.
    return () => {
      appStoreMutate({ currentThreadId: null });
      slideWatcher.stop();
    };
  }, [threadId]);

  // Auto-detect and load presentations from conversation history
  useEffect(() => {
    let foundPresentationId: string | null = null;
    let presentationTitle: string | null = null;

    // Scan all messages for init_presentation tool invocations
    for (const msg of messages) {
      if (msg.role === "assistant" && msg.parts) {
        for (const part of msg.parts) {
          if (part.type === "tool-invocation") {
            const toolPart = part as any;
            const toolName = toolPart.toolInvocation?.toolName;
            const result = toolPart.toolInvocation?.result;
            
            // Check if this is init_presentation tool
            if (toolName === 'slide-generator_init_presentation' && result?.content?.[0]?.text) {
              try {
                const parsedResult = JSON.parse(result.content[0].text);
                if (parsedResult?.success && parsedResult?.presentationId) {
                  foundPresentationId = parsedResult.presentationId;
                  presentationTitle = parsedResult.title || 'Presentation';
                  logger.info('ChatBot', 'Found presentation ID in conversation', { 
                    presentationId: foundPresentationId,
                    title: presentationTitle
                  });
                }
              } catch (e) {
                logger.error('ChatBot', 'Failed to parse init_presentation result', { error: e });
              }
            }
          }
        }
      }
    }

    // If we found a presentation ID, enable report mode and load the presentation
    if (foundPresentationId) {
      // Enable report mode if not already enabled
      if (!reportMode) {
        logger.info('ChatBot', 'Auto-enabling report mode for presentation');
        appStoreMutate({ reportMode: true });
      }

      // Set the current presentation context
      fetch('/api/slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'setPresentation',
          presentationId: foundPresentationId,
          title: presentationTitle
        })
      }).then(response => {
        if (response.ok) {
          logger.info('ChatBot', 'Set current presentation from conversation', {
            presentationId: foundPresentationId
          });
          // The slides will auto-refresh via polling in SimpleSlidePreview component
        }
      }).catch(error => {
        logger.error('ChatBot', 'Failed to set presentation context', { error });
      });
    }
  }, [messages, reportMode, appStoreMutate]);

  useEffect(() => {
    if (isInitialThreadEntry)
      containerRef.current?.scrollTo({
        top: containerRef.current?.scrollHeight,
        behavior: "instant",
      });
  }, [isInitialThreadEntry]);

  useEffect(() => {
    if (status === "submitted") {
      containerRef.current?.scrollTo({
        top: containerRef.current?.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [status]);

  useEffect(() => {
    if (messages.length > 0) {
      const latestMessage = messages[messages.length - 1];
      console.log("--- Latest message parts ---:", latestMessage.parts);
      
      // Store the last user message for retry functionality
      if (latestMessage.role === "user") {
        // Handle both simple string content and complex parts
        if (typeof latestMessage.content === "string" && latestMessage.content) {
          setLastUserMessage(latestMessage.content);
        } else if (latestMessage.parts && latestMessage.parts.length > 0) {
          // Extract text content from parts if available
          const textParts = latestMessage.parts
            .filter(part => part.type === "text")
            .map(part => part.text)
            .join(" ");
          
          if (textParts) {
            setLastUserMessage(textParts);
          }
        }
      }
      
      // Process AI responses for slide generation
      if (reportMode && latestMessage.role === "assistant" && slideDataCollector.isActive()) {
        // Extract data from the message
        const dataPoints = SlideDataCollector.extractDataFromMessage(latestMessage);
        
        // Add data points to collector
        dataPoints.forEach(point => {
          slideDataCollector.addDataPoint(point);
        });
      }
      
      // Process tool invocations to detect slide generation
      if (latestMessage.role === "assistant") {
        ToolInvocationInterceptor.processMessage(latestMessage);
      }
      
      // Log the whole message object for debugging
      console.log("--- Latest message object ---:", latestMessage);
    }
  }, [messages, reportMode]);

  return (
    <div className={clsx("flex h-full", reportMode ? "gap-4" : "")}>
      {/* Chat Section */}
      <div className={clsx("flex flex-col min-w-0 relative", reportMode ? "w-2/5" : "w-full")}>
        <div className="flex items-center gap-2 absolute top-4 right-4 z-10">
          <ReportModeToggle />
          <NewChatButton />
        </div>
        <div className="absolute top-0 left-0 h-12 w-full bg-gradient-to-b from-background to-transparent" />
        {messages.length > 0 ? (
          <>
            <div
              className={"flex flex-col gap-2 overflow-y-auto py-6"}
              ref={containerRef}
            >
              {messages.map((message, index) => (
                <PreviewMessage
                  threadId={threadId}
                  key={message.id}
                  message={message}
                  isLoading={isLoading && messages.length - 1 === index}
                  setMessages={setMessages}
                  reload={reload}
                  className={needSpaceClass(index) ? spaceClass : ""}
                  messageIndex={index}
                  messagesLength={messages.length}
                />
              ))}
              {status === "submitted" && messages.at(-1)?.role === "user" && !error && (
                <ThinkingMessage className={spaceClass} />
              )}
              {error && (
                <ErrorMessage onRetry={handleRetry} />
              )}
              <div className="min-w-0 min-h-52" />
            </div>
          </>
        ) : (
          <div className="mt-2">
            <Greeting setInput={setInput} />
          </div>
        )}
        <div className={clsx(messages.length && "absolute bottom-14", "w-full")}>
          <PromptInput
            threadId={threadId}
            input={input}
            append={handleAppend}
            setInput={setInput}
            isLoading={isLoading}
            onStop={stop}
          />
        </div>
      </div>
      
      {/* Slide Preview Section */}
      {reportMode && (
        <div className="w-3/5 min-w-0">
          <SimpleSlidePreview />
        </div>
      )}
      
      {/* Manual Report Toggle Button */}
      
    </div>
  );
}
