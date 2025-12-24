"use client";

import React from "react";
import type { UIMessage } from "ai";
import { memo, useMemo } from "react";
import equal from "fast-deep-equal";
import { motion } from "framer-motion";
import { cn } from "lib/utils";
import type { UseChatHelpers } from "@ai-sdk/react";
import { Alert, AlertDescription, AlertTitle } from "ui/alert";
import {
  UserMessagePart,
  AssistMessagePart,
  ToolMessagePart,
  ReasoningPart,
} from "./message-parts";
import { ToolInvocationInterceptor } from "@/lib/slides/tool-invocation-interceptor";
import Image from "next/image";
import { Button } from "ui/button";
import { Presentation } from "lucide-react"; // Import Presentation icon

interface Props {
  message: UIMessage;
  threadId: string;
  isLoading: boolean;
  setMessages: UseChatHelpers["setMessages"];
  reload: UseChatHelpers["reload"];
  className?: string;
  messageIndex?: number; // Index of this message in the messages array
  messagesLength?: number; // Total number of messages
}

const PurePreviewMessage = ({
  message,
  threadId,
  setMessages,
  isLoading,
  reload,
  className,
  messageIndex = 0,
  messagesLength = 1,
}: Props) => {
  console.log(`Rendering PurePreviewMessage for message ID: ${message.id}, Role: ${message.role}, isLoadingProp: ${isLoading}`); // Add log
  const isUserMessage = useMemo(() => message.role === "user", [message.role]);
  return (
    <div className="w-full mx-auto max-w-3xl px-6 group/message fade-in animate-in">
      <div
        className={cn(
          className,
          "flex gap-4 w-full group-data-[role=user]/message:ml-auto group-data-[role=user]/message:max-w-2xl",
        )}
      >
        <div className="flex flex-col gap-4 w-full">
          {message.experimental_attachments && (
            <div
              data-testid={"message-attachments"}
              className="flex flex-row justify-end gap-2"
            >
              {message.experimental_attachments.map((attachment) => (
                <Alert key={attachment.url}>
                  <AlertTitle>Attachment</AlertTitle>
                  <AlertDescription>
                    attachment not yet implemented 😁
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          )}

          {message.parts?.map((part, index) => {
            const key = `message-${message.id}-part-${part.type}-${index}`;
            const isLastPart = index === message.parts.length - 1;

            if (part.type === "reasoning") {
              return (
                <details key={key} className="border rounded p-2 my-2 bg-muted/30">
                  <summary className="font-semibold text-sm text-muted-foreground cursor-pointer hover:text-foreground">Thinking...</summary>
                  <ReasoningPart
                    reasoning={part.reasoning}
                    isThinking={isLastPart && isLoading} />
                </details>
              );
            }

            if (isUserMessage && part.type === "text") {
              return (
                <UserMessagePart
                  key={key}
                  part={part}
                  isLast={isLastPart}
                  message={message}
                  setMessages={setMessages}
                  reload={reload}
                />
              );
            }

            if (part.type === "text" && !isUserMessage) {
              return (
                <AssistMessagePart
                  threadId={threadId}
                  key={key}
                  part={part}
                  isLast={isLastPart}
                  message={message}
                  setMessages={setMessages}
                  reload={reload}
                />
              );
            }

            if (part.type === "tool-invocation") {
              // Get the tool name
              const toolPart = part as any; // Use any for easier access, relying on checks
              const toolName = toolPart.toolInvocation?.toolName ?? 'tool';
              const resultContent = toolPart.toolInvocation?.result?.content?.[0];
              const key = `${message.id}-${index}`;

              // Process tool invocation for slide generation detection
              if (toolPart.toolInvocation) {
                ToolInvocationInterceptor.processToolInvocation(toolPart.toolInvocation);
              }

              // Case 1: Result is TextContent with image_url: prefix
              if (resultContent?.type === 'text' && resultContent.text?.startsWith('image_url:')) {
                const imageUrl = resultContent.text.substring('image_url:'.length);
                // Only render the image if the extracted URL is not empty
                if (imageUrl) {
                  return (
                    <div key={key} className="my-2 relative w-full max-w-md h-auto aspect-auto">
                      <Image
                        src={imageUrl} // Use the extracted URL
                        alt={`Chart from ${toolName}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="rounded border object-contain"
                      />
                    </div>
                  );
                } else {
                  // Handle case where URL is empty after prefix (e.g., render nothing or an error)
                  console.error("Received image_url: prefix but URL was empty.");
                  return null; 
                }
              }
              // Case 2: Result is ImageContent (base64)
              else if (resultContent?.type === 'image') {
                const imageContent = resultContent as { mimeType: string; data: string };
                const imageUrl = `data:${imageContent.mimeType};base64,${imageContent.data}`;
                return (
                  <div key={key} className="my-2 relative w-full max-w-md h-auto aspect-auto">
                    <Image
                      src={imageUrl} // Use the base64 data URI
                      alt={`Image from ${toolName}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="rounded border object-contain"
                    />
                  </div>
                );
              }
              // Case 3: Other tool results (render expandable ToolMessagePart)
              else {
                // Calculate if this is the last message in the chat
                const isLastMessage = messageIndex === messagesLength - 1;
                // Calculate if this is the last part in the message
                const isLastPart = index === message.parts.length - 1;
                
                // Check if this is the PPTX tool and has a resource in the result
                const isPptxTool = toolName === 'mcp-pptx-server_generate_report_presentation';
                const pptxResource = isPptxTool && 
                  toolPart.toolInvocation?.result?.content?.[0]?.type === 'resource' && 
                  toolPart.toolInvocation?.result?.content?.[0]?.resource;
                
                return (
                  <React.Fragment key={key}>
                    <ToolMessagePart 
                      part={part} 
                      isLoading={isLoading}
                      isLastMessage={isLastMessage}
                      isLastPart={isLastPart}
                    />
                    
                    {/* Render additional PPTX button outside the tool call UI */}
                    {isPptxTool && pptxResource && pptxResource.uri && (
                      <div className="mt-4 mb-2">
                        <a href={pptxResource.uri} target="_blank" rel="noopener noreferrer" className="inline-block">
                          <Button variant="outline" size="sm">
                            <Presentation className="w-4 h-4 mr-2" />
                            {pptxResource.filename || pptxResource.text || 'Open Presentation'}
                          </Button>
                        </a>
                      </div>
                    )}
                  </React.Fragment>
                );
              }
            }

            // Default fallback for any other part type (shouldn't happen with current types)
            return null;
          })}
        </div>
      </div>
    </div>
  );
};

export const PreviewMessage = memo(
  PurePreviewMessage,
  (prevProps, nextProps) => {
    if (prevProps.message.id !== nextProps.message.id) return false;
    if (prevProps.isLoading !== nextProps.isLoading) return false;
    if (prevProps.className !== nextProps.className) return false;
    if (!equal(prevProps.message.parts, nextProps.message.parts)) return false;
    return true;
  },
);

export const ThinkingMessage = ({ className }: { className?: string }) => {
  const role = "assistant";
  return (
    <motion.div
      data-testid="message-assistant-loading"
      className={cn("w-full mx-auto max-w-3xl px-4 group/message", className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 1 } }}
      data-role={role}
    >
      <div className="flex flex-col gap-2 w-full">
        <div className="flex flex-col gap-4 text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex space-x-2">
              <motion.div
                className="h-2 w-2 rounded-full bg-primary"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
