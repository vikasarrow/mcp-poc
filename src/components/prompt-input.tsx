"use client";

import { cn } from "lib/utils";
import { Check, CornerRightUp, Paperclip, Pause, X, Link } from "lucide-react";
import { ReactNode, useMemo, useState, useRef } from "react";
import { Button } from "ui/button";
import { toast } from "sonner";
import { PastesContentCard } from "./pasts-content";
import { UseChatHelpers } from "@ai-sdk/react";
import { SelectModel } from "./select-model";
import { appStore } from "@/app/store";
import { useShallow } from "zustand/shallow";
import { customModelProvider } from "lib/ai/models";
import { McpListCombo } from "./mcp-list-combo";
import { createMCPToolId } from "lib/ai/mcp/mcp-tool-id";
import { ChatMessageAnnotation } from "app-types/chat";
import dynamic from "next/dynamic";
import { PromptVersionKey, PromptVersions } from "@/lib/ai/prompts";
import { ToolDisplaySettings } from "./tool-display-settings";
import { HideInDemo, DemoOnly } from "./demo-wrapper";
import { IS_DEV } from "@/lib/const";

interface PromptInputProps {
  placeholder?: string;
  setInput: (value: string) => void;
  input: string;
  onStop: () => void;
  append: UseChatHelpers["append"];
  threadId: string;
  isLoading?: boolean;
}

const MentionInput = dynamic(() => import("./mention-input"), {
  ssr: false,
  loading() {
    return <div className="h-[4rem] w-full animate-pulse"></div>;
  },
});

export default function PromptInput({
  placeholder = "Type a message...",
  threadId,
  append,
  input,
  setInput,
  onStop,
  isLoading,
}: PromptInputProps) {
  const [appStoreMutate, model, activeTool, mcpList, selectedPromptVersion, setSelectedPromptVersion] = appStore(
    useShallow((state) => [
      state.mutate,
      state.model,
      state.activeTool,
      state.mcpList,
      state.selectedPromptVersion,
      state.setSelectedPromptVersion,
    ]),
  );

  const [toolMentionItems, setToolMentionItems] = useState<
    { id: string; label: ReactNode }[]
  >([]);

  const modelList = useMemo(() => {
    return customModelProvider.modelsInfo;
  }, []);

  const [pastedContents, setPastedContents] = useState<string[]>([]);
  const [attachedFiles, setAttachedFiles] = useState<Array<{
    name: string;
    content: string;
    type: string;
    size: number;
  }>>([]);
  const [detectedUrls, setDetectedUrls] = useState<Array<{
    url: string;
    filename: string;
    type: string;
  }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toolList = useMemo(() => {
    return mcpList
      .filter((mcp) => mcp.status === "connected")
      .flatMap((mcp) => [
        {
          id: mcp.name,
          label: mcp.name,
        },
        ...mcp.toolInfo.map((tool) => {
          const id = createMCPToolId(mcp.name, tool.name);
          return {
            id,
            label: id,
          };
        }),
      ]);
  }, [mcpList]);

  const handlePaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData("text/plain");
    
    // Check if pasted text contains URLs
    const urlRegex = /(https?:\/\/[^\s]+\.(csv|xlsx?|json|txt|pdf)(\?[^\s]*)?)/gi;
    const hasUrls = urlRegex.test(text);
    
    if (hasUrls) {
      // If text contains URLs, process them immediately
      e.preventDefault();
      const newInput = input + text;
      setInput(newInput);
      // Use setTimeout to ensure the input is updated before detecting URLs
      setTimeout(() => {
        detectAndExtractUrls(newInput);
      }, 0);
    } else if (text.length > 500) {
      setPastedContents([...pastedContents, text]);
      e.preventDefault();
    } else {
      setInput(input + text);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      // Check file type
      const allowedTypes = [
        'text/csv',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      
      if (!allowedTypes.includes(file.type) && !file.name.match(/\.(csv|xlsx?)$/i)) {
        toast.error(`File type not supported: ${file.name}. Please upload CSV or Excel files.`);
        continue;
      }

      // Check file size (limit to 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`File too large: ${file.name}. Maximum size is 10MB.`);
        continue;
      }

      try {
        const content = await readFileAsBase64(file);
        
        // Save file to server upload directory
        await saveFileToServer(file.name, content, file.type);
        
        setAttachedFiles(prev => [...prev, {
          name: file.name,
          content,
          type: file.type,
          size: file.size
        }]);
        toast.success(`File attached: ${file.name}`);
      } catch (error) {
        toast.error(`Failed to read file: ${file.name}`);
      }
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const saveFileToServer = async (fileName: string, base64Content: string, fileType: string) => {
    try {
      const response = await fetch('/api/upload-file', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName,
          content: base64Content,
          fileType
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save file to server');
      }
    } catch (error) {
      console.error('Error saving file to server:', error);
      throw error;
    }
  };

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Remove data URL prefix to get just the base64 content
          const base64 = reader.result.split(',')[1];
          resolve(base64);
        } else {
          reject(new Error('Failed to read file'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  const removeAttachedFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  // URL detection function
  const detectAndExtractUrls = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+\.(csv|xlsx?|json|txt|pdf)(\?[^\s]*)?)/gi;
    const matches = text.match(urlRegex);
    
    if (matches) {
      const newUrls = matches.map(url => {
        // Better filename extraction - get the last part that contains the file extension
        const urlParts = url.split('/');
        let filename = urlParts[urlParts.length - 1]?.split('?')[0] || 'file';
        
        // If filename doesn't have extension, look for it in the URL path
        if (!filename.includes('.')) {
          for (let i = urlParts.length - 1; i >= 0; i--) {
            const part = urlParts[i];
            if (part && part.includes('.') && /\.(csv|xlsx?|json|txt|pdf)$/i.test(part)) {
              filename = part;
              break;
            }
          }
        }
        
        // Clean up filename - remove any remaining query parameters or fragments
        filename = filename.replace(/[?#].*$/, '');
        
        const extension = filename.split('.').pop()?.toLowerCase() || '';
        
        let type = 'unknown';
        if (['csv'].includes(extension)) type = 'text/csv';
        else if (['xlsx', 'xls'].includes(extension)) type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        else if (['json'].includes(extension)) type = 'application/json';
        else if (['txt'].includes(extension)) type = 'text/plain';
        else if (['pdf'].includes(extension)) type = 'application/pdf';
        
        return { url, filename, type };
      });
      
      setDetectedUrls(prev => [...prev, ...newUrls]);
      
      // Remove URLs from input text
      const cleanedText = text.replace(urlRegex, '').trim();
      setInput(cleanedText);
    }
  };

  // Handle input change to detect URLs
  const handleInputChange = (value: string) => {
    setInput(value);
    
    // Check for URLs when user types or pastes
    if (value.includes('http')) {
      detectAndExtractUrls(value);
    }
  };

  const removeDetectedUrl = (index: number) => {
    setDetectedUrls(prev => prev.filter((_, i) => i !== index));
  };

  const submit = () => {
    const userMessage = input?.trim() || "";

    const pastedContentsParsed = pastedContents.map((content) => ({
      type: "text" as const,
      text: content,
    }));

    // Add file attachments as content parts - ONLY metadata, NOT content
    const fileContentsParsed = attachedFiles.map((file) => ({
      type: "text" as const,
      text: `[ATTACHED FILE: ${file.name}]\nFile Type: ${file.type}\nFile Size: ${(file.size / 1024).toFixed(1)}KB\n[END FILE]`,
    }));

    // Add detected URLs as content parts
    const urlContentsParsed = detectedUrls.map((urlInfo) => ({
      type: "text" as const,
      text: `[DATA URL: ${urlInfo.filename}]\nURL: ${urlInfo.url}\nFile Type: ${urlInfo.type}\n[END URL]`,
    }));

    if (userMessage.length === 0 && pastedContentsParsed.length === 0 && fileContentsParsed.length === 0 && urlContentsParsed.length === 0) {
      return;
    }

    const chatPath = `/chat/${threadId}`;
    if (window.location.pathname !== chatPath) {
      window.history.replaceState({}, "", chatPath);
    }

    // No tool restrictions - let AI decide what tools it needs
    const annotations: ChatMessageAnnotation[] = [];

    setPastedContents([]);
    setAttachedFiles([]);
    setDetectedUrls([]);
    setToolMentionItems([]);
    setInput("");
    append!({
      role: "user",
      content: "",
      annotations,
      parts: [
        ...pastedContentsParsed,
        ...fileContentsParsed,
        ...urlContentsParsed,
        {
          type: "text",
          text: userMessage,
        },
      ],
    });
  };

  return (
    <div className="max-w-3xl mx-auto fade-in animate-in">
      <div className="z-10 mx-auto w-full max-w-3xl relative">
        <fieldset className="flex w-full min-w-0 max-w-full flex-col px-2">
          <div className="rounded-4xl backdrop-blur-sm transition-all duration-200 shadow-lg dark:bg-muted/20 bg-muted/40 border-dashed relative flex w-full flex-col cursor-text z-10 border border-muted items-stretch focus-within:border-muted-foreground hover:border-muted-foreground p-3">
            <div className="flex flex-col gap-3.5 px-1">
              <div className="relative min-h-[4rem]">
                <MentionInput
                  input={input}
                  onChange={handleInputChange}
                  onChangeMention={setToolMentionItems}
                  onEnter={submit}
                  placeholder={placeholder}
                  onPaste={handlePaste}
                  items={toolList}
                />
              </div>
              <div className="flex w-full items-center gap-2">
                {pastedContents.map((content, index) => (
                  <PastesContentCard
                    key={index}
                    initialContent={content}
                    deleteContent={() => {
                      setPastedContents((prev) => {
                        const newContents = [...prev];
                        newContents.splice(index, 1);
                        return newContents;
                      });
                    }}
                    updateContent={(content) => {
                      setPastedContents((prev) => {
                        const newContents = [...prev];
                        newContents[index] = content;
                        return newContents;
                      });
                    }}
                  />
                ))}
              </div>
              
              {/* File attachments display */}
              {attachedFiles.length > 0 && (
                <div className="flex w-full flex-wrap gap-2">
                  {attachedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-muted/50 rounded-md px-3 py-2 text-sm"
                    >
                      <Paperclip className="w-4 h-4" />
                      <span className="truncate max-w-[200px]">{file.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-1"
                        onClick={() => removeAttachedFile(index)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {/* Detected URLs display */}
              {detectedUrls.length > 0 && (
                <div className="flex w-full flex-wrap gap-2">
                  {detectedUrls.map((urlInfo, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded-sm bg-green-500 flex items-center justify-center">
                          <span className="text-[10px] font-bold text-white">
                            {urlInfo.type === 'text/csv' ? '📊' : 
                             urlInfo.type.includes('spreadsheet') ? '📈' : 
                             urlInfo.type === 'application/json' ? '{}' :
                             urlInfo.type === 'text/plain' ? 'T' : '📄'}
                          </span>
                        </div>
                        <span className="font-medium">
                          {(() => {
                            const parts = urlInfo.filename.split('.');
                            const extension = parts.pop();
                            const nameWithoutExt = parts.join('.');
                            const displayName = nameWithoutExt.length > 10 
                              ? '...' + nameWithoutExt.slice(-10)
                              : nameWithoutExt;
                            return `${displayName}.${extension}`;
                          })()}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-1 hover:bg-muted/50 rounded"
                        onClick={() => removeDetectedUrl(index)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex w-full items-center z-30">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="cursor-pointer"
                  onClick={handleAttachmentClick}
                >
                  <Paperclip />
                </Button>

                <SelectModel
                  onSelect={(model) => {
                    appStoreMutate({ model });
                  }}
                  providers={modelList}
                  model={model}
                >
                  <Button size={"sm"} variant={"ghost"}>
                    {model}
                  </Button>
                </SelectModel>
                <div className="flex-1" />
                {/* Prompt Version Selector - Only visible in development mode and not in demo mode */}
                <HideInDemo>
                  {IS_DEV && (
                    <select
                      value={selectedPromptVersion}
                      onChange={(e) => setSelectedPromptVersion(e.target.value as PromptVersionKey)}
                      className="bg-background border border-input rounded-md px-2 py-1 text-sm text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring mr-2"
                      aria-label="Select Prompt Version"
                    >
                      {(Object.keys(PromptVersions) as PromptVersionKey[]).map((key) => (
                        <option key={key} value={key}>
                          {PromptVersions[key]}
                        </option>
                      ))}
                    </select>
                  )}
                </HideInDemo>

                <HideInDemo>
                  <McpListCombo>
                    <Button
                      variant={activeTool ? "secondary" : "ghost"}
                      className={cn(
                        !activeTool && "text-muted-foreground",
                        "font-semibold mr-1 rounded-full",
                      )}
                    >
                      {activeTool && <Check size={3.5} />}
                      tools
                    </Button>
                  </McpListCombo>
                  <ToolDisplaySettings />
                </HideInDemo>
                <Button
                  onClick={() => {
                    if (isLoading) {
                      onStop();
                    } else {
                      submit();
                    }
                  }}
                  variant="ghost"
                  size="icon"
                  className={cn(
                    input.length > 0
                      ? "text-foreground"
                      : "text-muted-foreground",
                    "cursor-pointer rounded-xl",
                  )}
                >
                  {isLoading ? (
                    <Pause
                      size={16}
                      className="fill-muted-foreground text-muted-foreground"
                    />
                  ) : (
                    <CornerRightUp size={16} />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </fieldset>
      </div>
    </div>
  );
}
