"use client";

import { UIMessage } from "ai";
import { 
  Check,
  Copy,
  ChevronDown,
  ChevronDownIcon,
  RefreshCw,
  Search,            // Keep for iconMap
  Database,          // Keep for iconMap
  FileText,          // Keep for iconMap
  BarChart3,         // Keep for iconMap
  BarChart2,         // Keep for iconMap
  Wrench,            // Keep for iconMap and fallback
  Activity,          // Keep for iconMap
  FolderSearch,      // Keep for iconMap
  FileSearch,        // Keep for iconMap
  Folders,           // Keep for iconMap
  FileJson,          // Keep for iconMap
  FilePlus,          // Keep for iconMap
  FileEdit,          // Keep for iconMap
  FileX,             // Keep for iconMap
  Calculator,        // Keep for iconMap
  ListOrdered,       // Keep for iconMap
  ListPlus,          // Keep for iconMap
  ListMinus,         // Keep for iconMap
  Trash2,            // Keep for iconMap
  BarChart,          // Keep for iconMap
  PieChart,          // Keep for iconMap
  Cpu,               // Keep for iconMap
  XCircle,           // Keep for iconMap
  Gauge,             // Keep for iconMap
  Table,             // Keep for iconMap
  BookmarkPlus,      // Keep for iconMap
  List,              // Keep for iconMap
  BookmarkMinus,     // Keep for iconMap
  Layers,            // Keep for iconMap
  Loader2,           // Keep for spinner
  Pencil,            // Keep for edit button
  Clock,             // Keep for iconMap
  TableProperties as GridIcon, // Keep for iconMap
  Presentation,      // Correct icon for PPTX
  Send,              // Keep for iconMap
  Brain,             // Icon for sequential thinking
  File               // Added File icon
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "ui/tooltip";
import { Button } from "ui/button";
import { Markdown } from "./markdown";
import { PastesContentCard } from "./pasts-content";
import { cn } from "lib/utils";
import JsonView from "ui/json-view";
import { useState, useEffect } from "react";
import { MessageEditor } from "./message-editor";
import type { UseChatHelpers } from "@ai-sdk/react";
import { useCopy } from "@/hooks/use-copy";

import { Card, CardContent } from "ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { SelectModel } from "./select-model";
import { customModelProvider } from "lib/ai/models"; 
import { deleteMessagesByChatIdAfterTimestampAction } from "@/app/api/chat/actions";

import { toast } from "sonner";
import { MetricCardPart } from "@/components/message/MetricCardPart";
import { TableCardPart } from "@/components/message/TableCardPart"; 
import { ChartCardPart } from "@/components/message/ChartCardPart"; 
import Image from 'next/image';
import Link from 'next/link';

// Define the icon map
const iconMap = {
  Search, Database, FileText, BarChart3, BarChart2, Wrench, Activity, FolderSearch, FileSearch, Folders, FileJson,
  FilePlus, FileEdit, FileX, Calculator, ListOrdered, ListPlus, ListMinus, Trash2, BarChart, PieChart, Cpu, XCircle,
  Gauge, Table, BookmarkPlus, List, BookmarkMinus, Layers, Clock, GridIcon, Send, RefreshCw, Brain,
  Presentation // Correct PPTX icon in map
};

// Updated mapping for all tool display names
// Tool configuration with display names and icons
type ToolConfig = {
  displayName: string;
  icon: string;
};

// Tools whose standard UI wrapper should be hidden
// The tool will still be invoked, but only the custom component will be shown (if any)
const hiddenTools = new Set(['metric_card', 'table_card', 'chart_card']);

const toolConfigs: Record<string, ToolConfig> = {
  // Connection Management (likely no prefix)
  'connect-mongodb': { displayName: 'Connecting to Database', icon: 'Database' },
  'connect-original': { displayName: 'Reconnecting to Original Database', icon: 'RefreshCw' },
  'add-connection-alias': { displayName: 'Saving Connection Alias', icon: 'BookmarkPlus' },
  'list-connections': { displayName: 'Listing Saved Connections', icon: 'List' },
  'remove-connection-alias': { displayName: 'Removing Connection Alias', icon: 'BookmarkMinus' },
  'list-databases': { displayName: 'Listing Databases', icon: 'Layers' },

  // Database/Collection Operations (with 'mongo_' prefix)
  'mongo_use-database': { displayName: 'Selecting Database', icon: 'Database' },
  'mongo_list-collections': { displayName: 'Listing Data Categories', icon: 'Folders' },
  'mongo_analyze-schema': { displayName: 'Analyzing Data Structure', icon: 'FileJson' },
  'mongo_find-documents': { displayName: 'Searching Records', icon: 'Search' },
  'mongo_aggregate-data': { displayName: 'Analyzing Data', icon: 'BarChart2' },
  'mongo_insert-document': { displayName: 'Adding Record', icon: 'FilePlus' },
  'mongo_update-document': { displayName: 'Updating Record', icon: 'FileEdit' },
  'mongo_delete-document': { displayName: 'Deleting Record', icon: 'FileX' },
  'mongo_count-documents': { displayName: 'Counting Records', icon: 'Calculator' },
  'mongo_list-indexes': { displayName: 'Listing Data Indexes', icon: 'ListOrdered' },
  'mongo_create-index': { displayName: 'Creating Data Index', icon: 'ListPlus' },
  'mongo_drop-index': { displayName: 'Removing Data Index', icon: 'ListMinus' },
  'mongo_drop-collection': { displayName: 'Deleting Data Category', icon: 'Trash2' },
  'mongo_get-server-status': { displayName: 'Checking Server Status', icon: 'Activity' },
  'mongo_list-query-history': { displayName: 'Listing Query History', icon: 'Clock' },
  'mongo_get-db-stats': { displayName: 'Getting Database Statistics', icon: 'BarChart' },
  'mongo_get-collection-stats': { displayName: 'Getting Data Category Statistics', icon: 'PieChart' },
  'mongo_list-running-operations': { displayName: 'Listing Active Processes', icon: 'Cpu' },
  'mongo_kill-operation': { displayName: 'Stopping Active Process', icon: 'XCircle' },
  'mongo_explain-query': { displayName: 'Analyzing Query Performance', icon: 'Gauge' },

  // Vega-Lite Server Tools
  'vegalite-server_save_data': { displayName: 'Preparing Chart Data', icon: 'GridIcon' },
  'vegalite-server_visualize_data': { displayName: 'Generating Chart', icon: 'BarChart3' },

  // Pandoc Server Tools
  'pandoc-server_convert-contents': { displayName: 'Document Conversion', icon: 'FileText' },

  // DBHub (SQL Server) Tools
  'dbhub_execute_sql': { displayName: 'Accessing Business Records', icon: 'Table' },
  'dbhub_list_connectors': { displayName: 'Browse Available Data Sources', icon: 'Database' },

  // Elasticsearch/OpenSearch Server Tools (using 'elasticsearch' connection name)
  'elasticsearch_list_indices': { displayName: 'Browsing Search Categories', icon: 'FolderSearch' },
  'elasticsearch_get_index': { displayName: 'Checking Search Index Details', icon: 'FileSearch' },
  'elasticsearch_search_documents': { displayName: 'Finding Relevant Documents', icon: 'Search' },
  'elasticsearch_get_cluster_health': { displayName: 'Verifying Search Health', icon: 'Activity' },
  'elasticsearch_general_api_request': { displayName: 'Executing General API Request', icon: 'Send' },

  // PPTX Server Tools
  'mcp-pptx-server_generate_report_presentation': { displayName: 'Generating Presentation', icon: 'Presentation' },

  // Data Exploration Server Tools
  'data-exploration_load_csv': { displayName: 'Loading Data File', icon: 'FileSpreadsheet' },
  'data-exploration_run_script': { displayName: 'Analyzing Data', icon: 'Calculator' },

  // Slide Generator Tools - Beautiful presentation creation
  'ai_slide_generator': { displayName: '✨ AI Slide Designer', icon: 'Brain' },
  'slide-generator_init_presentation': { displayName: '🚀 Initializing Presentation', icon: 'FileSliders' },
  'slide-generator_generate_slide_ai': { displayName: '🤖 AI Slide Generation', icon: 'Brain' },
  'slide-generator_export_deck': { displayName: '📊 Exporting PowerPoint', icon: 'Presentation' },
  'slide-generator_create_presentation': { displayName: '🎨 Creating Presentation', icon: 'Presentation' },

  // Add more mappings as needed
};

// For backward compatibility
const toolDisplayNames: Record<string, string> = Object.fromEntries(
  Object.entries(toolConfigs).map(([key, config]) => [key, config.displayName])
);

interface ImagePart {
  type: "image";
  mimeType: string;
  data: string;
}

type MessagePart = UIMessage["parts"][number] | ImagePart;

type TextMessagePart = Extract<MessagePart, { type: "text" }>;
type AssistMessagePart = MessagePart;
type ToolMessagePart = Extract<MessagePart, { type: "tool-invocation" }>;

interface UserMessagePartProps {
  part: TextMessagePart;
  isLast: boolean;
  message: UIMessage;
  setMessages: UseChatHelpers["setMessages"];
  reload: UseChatHelpers["reload"];
}

interface AssistMessagePartProps {
  part: MessagePart;
  message: UIMessage;
  isLast: boolean;
  threadId: string;
  setMessages: UseChatHelpers["setMessages"];
  reload: UseChatHelpers["reload"];
}

interface ToolMessagePartProps {
  part: ToolMessagePart;
  isLoading?: boolean;
  isLastMessage?: boolean;
  isLastPart?: boolean;
}

export const UserMessagePart = ({
  part,
  isLast,
  message,
  setMessages,
  reload,
}: UserMessagePartProps) => {
  const { copied, copy } = useCopy();
  const [mode, setMode] = useState<"view" | "edit">("view");

  if (mode === "edit") {
    return (
      <div className="flex flex-row gap-2 items-start w-full">
        <MessageEditor
          message={message}
          setMode={setMode}
          setMessages={setMessages}
          reload={reload}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 items-end">
      <div className="flex justify-end gap-2">
        {isLast && (
          <>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  data-testid="message-edit-button"
                  variant="ghost"
                  size="icon"
                  className="size-3! p-4! opacity-0 group-hover/message:opacity-100"
                  onClick={() => setMode("edit")}
                >
                  <Pencil />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Edit</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  data-testid="message-edit-button"
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "size-3! p-4! opacity-0 group-hover/message:opacity-100",
                  )}
                  onClick={() => copy(part.text)}
                >
                  {copied ? <Check /> : <Copy />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Copy</TooltipContent>
            </Tooltip>
          </>
        )}
      </div>
      <div
        data-testid="message-content"
        className={cn("flex flex-col gap-4 max-w-[80%]", {
          "bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 px-3 py-2 rounded-xl": isLast,
        })}
      >
        {isLast ? (
          <p className="whitespace-pre-wrap text-sm">{part.text}</p>
        ) : (
          <PastesContentCard initialContent={part.text} readonly />
        )}
      </div>

      <div className="flex w-full justify-end">
        {isLast && (
          <>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  data-testid="message-edit-button"
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "size-3! p-4! opacity-0 group-hover/message:opacity-100",
                  )}
                  onClick={() => copy(part.text)}
                >
                  {copied ? <Check /> : <Copy />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Copy</TooltipContent>
            </Tooltip>
          </>
        )}
      </div>
    </div>
  );
};

export const AssistMessagePart = ({
  part,
  isLast, 
  reload,
  message,
  setMessages,
  threadId,
}: AssistMessagePartProps) => {
  const { copied, copy } = useCopy();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string | null>(
    () => {
      const modelAnnotation = message.annotations?.find(
        (a) => a && typeof a === 'object' && 'type' in a && a.type === "model",
      );
      if (
        modelAnnotation &&
        typeof (modelAnnotation as any).data === 'object' && 
        (modelAnnotation as any).data !== null &&
        'name' in (modelAnnotation as any).data && 
        typeof (modelAnnotation as any).data.name === 'string' 
      ) {
        return (modelAnnotation as any).data.name; 
      }
      return null;
    },
  );

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleRegenerate = async () => {
    const userMessagesAnnotation = message.annotations?.find(
      (a) =>
        a && typeof a === 'object' && 'type' in a && a.type === 'user_messages'
    );
    if (userMessagesAnnotation && Array.isArray((userMessagesAnnotation as any).data)) {
      setMessages((userMessagesAnnotation as any).data as any); 
    }

    if (threadId) { 
      try {
        await deleteMessagesByChatIdAfterTimestampAction(threadId);
        toast.info("Regenerating response...");
      } catch (error) {
        console.error("Failed to delete messages:", error);
        toast.error("Failed to prepare for regeneration.");
      }
    } else {
      toast.error("Could not regenerate response. Thread ID missing.");
    }
  };

  const handleModelChange = async (model: string) => {
    setSelectedModel(model);
    const modelAnnotation = {
      type: "model",
      data: { name: model },
    };

    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.id === message.id
          ? {
              ...msg,
              annotations: [
                ...(msg.annotations?.filter((a) => !(a && typeof a === 'object' && 'type' in a && a.type === "model")) ?? []),
                modelAnnotation as any, 
              ],
            }
          : msg,
      ),
    );

    toast.success(`Model changed to ${model}`);
  };

  if (isEditing) {
    return (
      <div className="flex flex-row gap-2 items-start w-full">
        <MessageEditor
          message={message}
          setMode={(newMode) => setIsEditing(newMode === 'edit')}
          setMessages={setMessages}
          reload={reload}
        />
      </div>
    );
  }

  switch (part.type) {
    case "image": 
      const imagePart = part as ImagePart; 
      const directImageUrl = `data:${imagePart.mimeType};base64,${imagePart.data}`; 
      return (
        <div className="my-2 relative w-full max-w-md h-auto aspect-auto"> 
          <Image
            src={directImageUrl}
            alt="Assistant generated image"
            fill
            sizes="(max-width: 768px) 100vw, 50vw" 
            className="rounded border object-contain" 
          />
        </div>
      );

    case "text":
      const textPart = part as TextMessagePart; 
      return (
        <div className="flex flex-col gap-2">
          <div className="flex justify-end gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-5 text-muted-foreground hover:text-foreground"
                  onClick={() => copy(textPart.text)}
                >
                  {copied ? (
                    <Check className="size-3" />
                  ) : (
                    <Copy className="size-3" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Copy</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-5 text-muted-foreground hover:text-foreground"
                  onClick={handleEdit}
                >
                  <Pencil className="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Edit</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-5 text-muted-foreground hover:text-foreground"
                  onClick={handleRegenerate}
                >
                  <RefreshCw className="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Regenerate</TooltipContent>
            </Tooltip>
          </div>
          <div data-testid="message-content">
            {(() => {
              const filePathMatch = textPart.text.match(/(\/files\/[\w.-]+\.(pdf|docx|html?|pptx))/i);
              if (filePathMatch) {
                const filePath = filePathMatch[1];
                const extension = filePathMatch[2].toLowerCase(); // Ensure lowercase comparison
                const parts = textPart.text.split(filePath);

                return (
                  <div className="flex flex-col space-y-0">
                    {parts[0] && <Markdown>{parts[0]}</Markdown>}
                    <div className="mt-0 pt-0">
                      <a href={filePath} target="_blank" rel="noopener noreferrer" className="inline-block mt-0 mb-2">
                        <Button variant="outline" size="sm">
                          {extension === 'pdf' ? <FileText className="w-4 h-4 mr-2" /> :
                           extension === 'docx' ? <FileText className="w-4 h-4 mr-2" /> :
                           extension === 'pptx' ? <Presentation className="w-4 h-4 mr-2" /> :
                           /* Add other extensions like 'html'/'htm' here if needed */
                           <File className="w-4 h-4 mr-2" />} {/* Default file icon */}

                          {extension === 'pdf' ? 'PDF' :
                           extension === 'docx' ? 'DOCX' :
                           extension === 'pptx' ? 'PPTX' :
                           /* Add other labels like 'HTML' here if needed */
                           'File'} {/* Default label */}
                        </Button>
                      </a>
                    </div>
                    {parts[1] && <Markdown>{parts[1]}</Markdown>}
                  </div>
                );
              }
              // Default rendering if no file path found
              return <Markdown>{textPart.text}</Markdown>;
            })()}
          </div>
          {isLast && (
            <div className="flex justify-end items-center gap-2 mt-2">
              <span className="text-xs text-muted-foreground"></span>
              <SelectModel
                model={selectedModel ?? ''} 
                onSelect={handleModelChange} 
                providers={customModelProvider.modelsInfo} 
              />
            </div>
          )}
        </div>
      );

    default:
      console.warn("Unknown message part type:", part.type, part);
      return (
        <div className="text-red-500 italic my-2">
          Unsupported message part type: {part.type}
        </div>
      );
  }
};

export const ToolMessagePart = ({ part, isLoading = false, isLastMessage = false, isLastPart = false }: ToolMessagePartProps) => {
  const invocation = part.toolInvocation;
  const result = (invocation as any)?.result;
  const toolName = invocation?.toolName ?? 'tool';
  const args = invocation?.args ?? {};
  const toolCallId = invocation?.toolCallId;

  const IconName = toolConfigs[toolName]?.icon ?? 'Wrench';
  const IconComponent = iconMap[IconName as keyof typeof iconMap] || Wrench;

  const isHiddenTool = hiddenTools.has(toolName);

  const [isExpanded, setIsExpanded] = useState(false);
  const [showInitialLoader, setShowInitialLoader] = useState(true);

  const toolDisplayName = toolDisplayNames[toolName] || toolName;

  const isMetricCard = toolName === 'metric_card';
  const hasMetricResult = isMetricCard && (part.toolInvocation as any).result;
  const isTableCard = toolName === 'table_card';
  const hasTableResult = isTableCard && (part.toolInvocation as any).result;
  const isChartCard = toolName === 'chart_card';
  const hasChartResult = isChartCard && (part.toolInvocation as any).result;
  const isExportDeck = toolName === 'slide-generator_export_deck';
  const hasExportResult = isExportDeck && (part.toolInvocation as any).result;

  const isSequential = toolName === 'sequentialthinking_process_thought' || toolName === 'sequentialthinking_generate_summary';

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInitialLoader(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []); 

  if (isSequential) {
    const thoughtContent = args?.thought ? String(args.thought) : 'No thought content available.';
    const stage = args?.stage ? String(args.stage) : 'Thinking';
    const thoughtSnippet = thoughtContent.substring(0, 50) + (thoughtContent.length > 50 ? '...' : ''); 
    const nextThoughtNeeded = args?.next_thought_needed === true;

    const IconComponent = Brain;

    const showLoader = isLoading && isLastMessage && isLastPart && nextThoughtNeeded;

    return (
      <div className="inline-flex">
        <details className="group/seq my-2"> 
          <summary 
            className={cn(
              "list-none flex flex-row gap-2 items-center text-sm cursor-pointer", 
              "px-2 py-2 rounded-md", 
              "text-muted-foreground hover:text-foreground transition-colors", 
              "bg-gradient-to-r from-zinc-100/20 to-zinc-100/5 dark:from-zinc-800/20 dark:to-zinc-800/5" 
            )}
          >
            <IconComponent className="size-4 mr-2 text-muted-foreground flex-shrink-0 self-center" /> 
            <div className="flex-grow flex flex-col"> 
              <div className="flex items-center"> 
                <span className="font-medium">{stage}</span> 
                {showLoader && (
                  <Loader2 className="ml-2 size-3 animate-spin text-muted-foreground" />
                )}
              </div>
              <span className="text-xs text-muted-foreground group-open/seq:hidden">{thoughtSnippet}</span> 
            </div>
            <ChevronDownIcon 
              className={cn(
                "size-4 transition-transform duration-300 flex-shrink-0 self-center ml-2", 
                "group-open/seq:rotate-180" 
              )} 
            />
          </summary>

          <div className="pl-7 pt-2"> 
            <div 
              className="text-sm text-muted-foreground flex flex-col gap-2 pb-2" 
            >
               {thoughtContent} 
             </div>
          </div>
        </details>
      </div>
    );
  }

  if (isMetricCard && hasMetricResult) {
    return (
      <div className="mb-2">
        <MetricCardPart invocation={part.toolInvocation as any} />
      </div>
    );
  }

  if (isTableCard && hasTableResult) {
    return (
      <div className="mb-2">
        <TableCardPart invocation={part.toolInvocation as any} />
      </div>
    );
  }

  if (isChartCard && hasChartResult) {
    return (
      <div className="mb-2">
        <ChartCardPart invocation={part.toolInvocation as any} />
      </div>
    );
  }

  // Special handling for export_deck results with presentationId
  if (isExportDeck && hasExportResult) {
    const presentationId = result?.presentationId;
    const fileUrl = result?.fileUrl;
    const fileName = result?.fileName || 'presentation.pptx';
    
    if (presentationId) {
      return (
        <div className="mb-2">
          <Card className="p-4">
            <CardContent className="flex items-center justify-between p-0">
              <div className="flex items-center gap-2">
                <Presentation className="w-5 h-5 text-blue-600" />
                <span className="font-medium">Presentation Exported</span>
              </div>
              <div className="flex gap-2">
                <Link href={`/presentations/${presentationId}`}>
                  <Button variant="outline" size="sm">
                    View Presentation
                  </Button>
                </Link>
                {fileUrl && (
                  <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Download {fileName}
                    </Button>
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }
  }

  return (
    <>
      {!isHiddenTool && (
        <div key={toolCallId} className="flex flex-col gap-2 group">
        <div
          className="flex flex-row gap-2 items-center cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Button
            variant="outline"
            className={cn(
              "flex flex-row gap-3 justify-between items-center px-4 py-2.5 rounded-lg",
              "bg-gradient-to-r from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 hover:from-zinc-100 hover:to-zinc-200 dark:hover:from-zinc-700 dark:hover:to-zinc-800",
              "border border-zinc-200 dark:border-zinc-700 shadow-sm min-w-52 transition-all duration-200",
              "text-foreground dark:text-zinc-200",
              showInitialLoader && "animate-pulse", 
            )}
          >
            <div className="flex items-center gap-2">
              <IconComponent size={16} className="text-muted-foreground" />
              <p className={cn("font-medium text-sm text-zinc-700 dark:text-zinc-200")}>{toolDisplayName}</p>
            </div>
            {showInitialLoader ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <ChevronDown
                className={cn(
                  isExpanded && "rotate-180",
                  "transition-transform duration-300",
                  "size-4 text-slate-500",
                )}
              />
            )}
          </Button>
        </div>
        {isExpanded ? (
          <Card className="relative mt-2 p-4 max-h-[50vh] overflow-y-auto bg-background">
            <CardContent className="flex flex-row gap-4 text-sm ">
              <div className="w-1/2 min-w-0 flex flex-col">
                <div className="flex items-center gap-2 mb-2 pt-2 pb-1 bg-background z-10">
                  <h5 className="text-muted-foreground text-sm font-medium">
                    Inputs
                  </h5>
                </div>
                <JsonView data={args} />
              </div>

              <div className="w-1/2 min-w-0 pl-4 flex flex-col">
                <div className="flex items-center gap-2 mb-4 pt-2 pb-1 bg-background z-10">
                  <h5 className="text-muted-foreground text-sm font-medium">
                    Outputs
                  </h5>
                </div>
                <div className="mt-2 space-y-2">
                  {result && Array.isArray(result.content) && result.content.length > 0 ? (
                    <div className="text-xs bg-zinc-100 dark:bg-zinc-800 p-3 rounded-md overflow-x-auto">
                      {(result.content as any[]).map((contentPart, index) => {
                        const typeValue = contentPart?.type;
                        const resource = contentPart?.resource;
                        const mimeTypeValue = resource?.mimeType?.trim();
                        const pptxMimeType = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
                        const pdfMimeType = 'application/pdf';
                        
                        console.log('typeValue', typeValue);
                        console.log('resource', resource);
                        console.log('pptxMimeType', pptxMimeType);
                        console.log('pdfMimeType', pdfMimeType);
                        // --- PPTX Handling (Mirroring PDF, with trim) ---
                        if (typeValue === 'resource' && resource?.mimeType?.trim() === pptxMimeType && resource) {
                          return (
                            <div key={index} className="mt-2">
                              <a href={resource.uri} target="_blank" rel="noopener noreferrer" className="inline-block">
                                <Button variant="outline" size="sm">
                                  <Presentation className="w-4 h-4 mr-2" /> {/* Use Presentation Icon */}
                                  {resource.filename || resource.text || 'Open Presentation'} {/* Use filename or text */}
                                </Button>
                              </a>
                            </div>
                          );
                        }
                        // --- PDF Handling (Existing logic, with trim for safety) ---
                        else if (typeValue === 'resource' && resource?.mimeType?.trim() === pdfMimeType && resource) {
                          return (
                              <div key={index} className="mt-2">
                                <a href={resource.uri} target="_blank" rel="noopener noreferrer" className="inline-block">
                                  <Button variant="outline" size="sm">
                                    <FileText className="w-4 h-4 mr-2" /> {/* PDF uses FileText */}
                                    {resource.filename || resource.text || 'Open Document'}
                                  </Button>
                                </a>
                              </div>
                            );
                        }
                        // --- Fallback for other text/content types ---
                        else if (typeValue === 'text' && contentPart.text) {
                           // Render simple text or a JSON view if it's complex object text?
                          return <pre key={index} className="whitespace-pre-wrap break-words">{typeof contentPart.text === 'string' ? contentPart.text : JSON.stringify(contentPart.text, null, 2)}</pre>;
                        }
                         // --- General Fallback ---
                        else {
                           // Render the raw part if it doesn't match known types
                           return <JsonView key={index} data={contentPart ?? { error: "Unknown content part structure" }} />;
                        }
                      })}
                    </div>
                  ) : (
                    // Fallback if result is not an array or empty
                    <JsonView data={result ?? { error: "Result not array or empty" }} />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : null}
      </div>
      )}
    </>
  );
};

export function ReasoningPart({
  reasoning,
  isThinking,
}: {
  reasoning: string;
  isThinking?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const variants = {
    collapsed: {
      height: 0,
      opacity: 0,
      marginTop: 0,
      marginBottom: 0,
    },
    expanded: {
      height: "auto",
      opacity: 1,
      marginTop: "1rem",
      marginBottom: "0.5rem",
    },
  };

  return (
    <div
      className="flex flex-col cursor-pointer"
      onClick={() => {
        setIsExpanded(!isExpanded);
      }}
    >
      <div className="flex flex-row gap-2 items-center text-ring hover:text-primary transition-colors">
        <div className="font-medium">Reasoned for a few seconds</div>
        <button
          data-testid="message-reasoning-toggle"
          type="button"
          className="cursor-pointer"
        >
          <ChevronDownIcon size={16} />
        </button>
      </div>

      <div className="pl-4">
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              data-testid="message-reasoning"
              key="content"
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              variants={variants}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
              className="pl-6 text-muted-foreground border-l flex flex-col gap-4"
            >
              <Markdown>{reasoning}</Markdown>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {isThinking && (
        <motion.div
          className="h-2 w-2 rounded-full bg-primary mt-4"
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
      )}
    </div>
  );
}
