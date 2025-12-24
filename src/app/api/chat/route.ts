import {
  appendResponseMessages,
  createDataStreamResponse,
  smoothStream,
  streamText,
  Tool,
  type UIMessage,
} from "ai";

import { generateTitleFromUserMessageAction } from "@/app/api/chat/actions";
import { customModelProvider, isToolCallUnsupported } from "lib/ai/models";
import { metricCardTool } from '@/ai/tools/metricCard';
import { tableCardTool } from '@/ai/tools/tableCard';
import { chartCardTool } from '@/ai/tools/chartCard';
import { slideGeneratorTools } from '@/ai/tools/slide-generator'; 

import { getMockUserSession } from "lib/mock";
import { mcpClientsManager } from "../mcp/mcp-manager";

import { chatService } from "lib/db/chat-service";
import logger from "logger";
import { getSystemPrompt, PromptVersionKey } from "lib/ai/prompts";
import { IS_DEV } from "lib/const";
import * as fs from 'fs/promises'; 
import * as path from 'path';
import { processAttachedFiles, createFileProcessingPrompt } from "lib/file-processing"; 

const logFilePath = path.join(process.cwd(), 'logs', 'chat.log');

const { insertMessage, insertThread, selectThread } = chatService;

// Allow streaming responses up to 120 seconds
export const maxDuration = 120;

const filterToolsByMentions = (
  mentions: string[],
  tools: Record<string, Tool>,
) => {
  return Object.fromEntries(
    Object.keys(tools)
      .filter((tool) => mentions.some((mention) => tool.startsWith(mention)))
      .map((tool) => [tool, tools[tool]]),
  );
};

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const {
      id,
      messages,
      model: modelName,
      action,
      activeTool,
      clientId, 
      promptVersion, 
    } = json as {
      id?: string;
      messages: Array<UIMessage>;
      model: string;
      action?: "update-assistant" | "";
      activeTool?: boolean;
      clientId?: string;
      promptVersion?: PromptVersionKey; 
    };
    
    const currentClientId = clientId || "5cbaf6834e8bbf054fad4e19"; 

    let thread = id ? await selectThread(id) : null;

    const userId = getMockUserSession().id;

    const message = messages
      .filter((message) => message.role === "user")
      .at(-1);

    if (!message) {
      return new Response("No user message found", { status: 400 });
    }

    if (!thread) {
      const title = await generateTitleFromUserMessageAction({
        message,
        model: customModelProvider.getModel(modelName),
      });

      thread = await insertThread({
        title,
        id,
        userId,
      });
    }

    const annotations: any[] =
      (message.annotations) ?? [];

    const requiredTools = (
      annotations?.filter((a) => a.requiredTools)
        .flatMap((annotation) => annotation.requiredTools)
        .filter(Boolean) as string[]
    ) ?? [];

    // Process attached files and modify message if files are present
    const processedFiles = processAttachedFiles(message.parts || []);
    let processedMessages = messages;
    
    if (processedFiles.length > 0) {
      // Find the last user message and enhance it with file processing instructions
      const lastUserMessage = processedMessages[processedMessages.length - 1];
      if (lastUserMessage && lastUserMessage.role === 'user') {
        const userText = lastUserMessage.parts
          ?.filter(part => part.type === 'text' && !(part as any).text?.includes('[ATTACHED FILE:'))
          .map(part => (part as any).text)
          .join(' ') || '';
        
        const enhancedPrompt = createFileProcessingPrompt(processedFiles, userText);
        
        // Create a new message with the enhanced prompt
        processedMessages = [
          ...messages.slice(0, -1),
          {
            ...lastUserMessage,
            parts: [
              {
                type: 'text',
                text: enhancedPrompt
              }
            ]
          }
        ];
      }
    }

    logger.log("Prompt version:", promptVersion);

    // Fetch backend tools
    const backendTools = mcpClientsManager.tools();
    logger.debug("Fetched backend tools:", Object.keys(backendTools));

    // Patch Elasticsearch tool schemas for Gemini compatibility
    const patchedBackendTools = Object.entries(backendTools).reduce((acc, [key, tool]) => {
      const toolDefinition = tool as any;

      // --- Check if parameters and the nested jsonSchema exist ---
      if (toolDefinition.parameters?.jsonSchema) {
        const schema = toolDefinition.parameters.jsonSchema as any; // Access nested schema

        // --- DEBUG: Log original required array (from nested schema) ---
        if (schema.required) {
          logger.debug(`Original required for ${key}:`, JSON.stringify(schema.required));
        } else {
          logger.debug(`No original required array found in jsonSchema for ${key}`);
        }
        // --- END DEBUG ---

        // --- Patching logic for elasticsearch tools ---
        if (key.startsWith('elasticsearch_')) {
          if (schema.required && Array.isArray(schema.required)) {
            const originalRequired = [...schema.required];
            // Filter 'body' and 'params' AND 'document' (another complex type causing issues)
            schema.required = schema.required.filter(
              (prop: string) => prop !== 'body' && prop !== 'params' && prop !== 'document'
            );
            logger.debug(`Patched required for ${key}: ${JSON.stringify(originalRequired)} -> ${JSON.stringify(schema.required)}`);
          }

          // Ensure properties exist for object types Gemini might need
          if (schema.properties) {
            for (const prop of ['body', 'params', 'document']) { // Check common complex types
              if (schema.properties[prop] && schema.properties[prop].type === 'object') {
                schema.properties[prop].properties = schema.properties[prop].properties ?? {};
                 // Ensure additionalProperties is not explicitly false if properties is empty
                if (Object.keys(schema.properties[prop].properties).length === 0 && schema.properties[prop].additionalProperties === false) {
                  logger.warn(`Setting additionalProperties to true for empty object property ${prop} in ${key}`);
                  schema.properties[prop].additionalProperties = true; 
                }
              }
            }
          }
        }
        // --- End Patching logic ---

      } else {
        // --- DEBUG: Log if parameters or jsonSchema is missing ---
        logger.debug(`Skipping patching for ${key}: parameters or parameters.jsonSchema missing.`);
        // --- END DEBUG ---
      }

      acc[key] = toolDefinition;
      return acc;
    }, {} as Record<string, any>);

    // Override MCP slide generator tool with our wrapper
    if (patchedBackendTools['slide-generator_generate_slide_ai']) {
      console.log('[Chat Route] Overriding MCP slide generator tool with our wrapper');
      delete patchedBackendTools['slide-generator_generate_slide_ai'];
    }
    
    // Combine patched backend tools with other client-defined tools
    const allToolsList = {
      ...patchedBackendTools, // Use patched backend tools
      metric_card: metricCardTool,
      table_card: tableCardTool,
      chart_card: chartCardTool,
      // Don't expose slideGeneratorTools to avoid confusion
      // Just override the MCP tool with our wrapper
      'slide-generator_generate_slide_ai': slideGeneratorTools.ai_slide_generator,
    };
    
    // Debug: Check MCP tools are available
    console.log('[Chat Route] slide-generator_init_presentation exists:', !!allToolsList['slide-generator_init_presentation']);
    console.log('[Chat Route] slide-generator_generate_slide_ai exists:', !!allToolsList['slide-generator_generate_slide_ai']);
    console.log('[Chat Route] slide-generator_export_deck exists:', !!allToolsList['slide-generator_export_deck']);

    // --- DEBUG: Log tools 47 and 48 --- 
    const finalToolsArray = Object.entries(allToolsList); // Convert to array to check indices
    if (finalToolsArray.length > 48) {
      const tool47 = finalToolsArray[47];
      const tool48 = finalToolsArray[48];
      logger.debug(`Tool at index 47: Name = ${tool47[0]}`);
      logger.debug(`Tool at index 47: Schema = ${JSON.stringify((tool47[1] as any)?.parameters?.jsonSchema, null, 2)}`); // Log nested schema
      logger.debug(`Tool at index 48: Name = ${tool48[0]}`);
      logger.debug(`Tool at index 48: Schema = ${JSON.stringify((tool48[1] as any)?.parameters?.jsonSchema, null, 2)}`); // Log nested schema
    } else {
      logger.debug("Not enough tools to check indices 47 and 48.");
    }
    // --- END DEBUG ---

    // Use the defined model
    const model = customModelProvider.getModel(modelName);

    const finalToolsForLog = isToolCallUnsupported(model) 
        ? undefined
        : requiredTools.length
          ? filterToolsByMentions(requiredTools, allToolsList)
          : allToolsList;
    if (finalToolsForLog) {
      const toolNames = Object.keys(finalToolsForLog);
      console.log(`>>> DEBUG: Tools initialized (${toolNames.length} total):`, toolNames);
      // Check specifically for slide generator tools
      console.log('>>> DEBUG: Has slide-generator_init_presentation:', toolNames.includes('slide-generator_init_presentation'));
      console.log('>>> DEBUG: Has slide-generator_generate_slide_ai:', toolNames.includes('slide-generator_generate_slide_ai'));
      console.log('>>> DEBUG: Has ai_slide_generator:', toolNames.includes('ai_slide_generator'));
      if (requiredTools.length > 0) {
        console.log('>>> DEBUG: Required tools filter active:', requiredTools);
      }
    } else {
      console.log(">>> DEBUG: No tools would be passed (model unsupported or none selected).");
    }

    const toolChoice = !activeTool ? "none" : "auto";

    async function logRawStreamChunks(stream: ReadableStream) {
      console.log(">>> ENTERING logRawStreamChunks");
      const reader = stream.getReader();
      const streamStartTime = new Date().toISOString();
      const startMarker = `--- STREAM START (${streamStartTime}) ---\n`;
      const logDirPath = path.join(process.cwd(), 'logs');
      await fs.mkdir(logDirPath, { recursive: true });
      const currentLogFilePath = path.join(logDirPath, 'chat.log');

      try {
        console.log(">>> logRawStreamChunks: About to write start marker to:", currentLogFilePath);
        await fs.appendFile(currentLogFilePath, startMarker);
        console.log(">>> logRawStreamChunks: Wrote start marker.");

        console.log(">>> logRawStreamChunks: Entering read loop.");
        while (true) {
          console.log(">>> logRawStreamChunks: Awaiting reader.read()");
          const { done, value } = await reader.read();
          console.log(`>>> logRawStreamChunks: Read result - done: ${done}, value: ${value ? 'present' : 'absent'}`);
          if (value) {
            console.log('>>> Raw Chunk Type:', typeof value);
          }
          if (done) {
            console.log(">>> logRawStreamChunks: Stream done. About to write end marker.");
            await fs.appendFile(currentLogFilePath, `\n--- STREAM END (${streamStartTime}) ---\n\n`);
            console.log(">>> logRawStreamChunks: Wrote end marker.");
            break;
          }
          const chunkString = JSON.stringify(value, null, 2);
          console.log({ jsonChunkForFile: chunkString }, ">>> logRawStreamChunks: Stringified chunk. About to append.");
          await fs.appendFile(currentLogFilePath, chunkString + '\n');
          console.log(">>> logRawStreamChunks: Appended chunk.");
        }
      } catch (error) {
        console.error(">>> logRawStreamChunks: Error processing/writing log stream chunk:", error);
        try {
          await fs.appendFile(currentLogFilePath, `\n*** ERROR Logging Stream (${streamStartTime}): ${error} ***\n`);
        } catch (fsError) {
          console.error(">>> logRawStreamChunks: Could not write error to log file:", fsError);
        }
      } finally {
        console.log(">>> logRawStreamChunks: Releasing lock.");
        reader.releaseLock();
        console.log(">>> logRawStreamChunks: Lock released. Exiting function.");
      }
    }

    console.log({ calculatedLogPath: logFilePath }, "Log file path calculated before stream creation")

    return createDataStreamResponse({
      execute: async (dataStream) => {
        const result = streamText({
          model,
          system: getSystemPrompt(currentClientId, IS_DEV ? promptVersion : 'P3'), 
          messages: processedMessages,
          experimental_transform: smoothStream({ chunking: "word" }),
          tools: isToolCallUnsupported(model) 
            ? undefined
            : requiredTools.length
              ? filterToolsByMentions(requiredTools, allToolsList) 
              : allToolsList, 
          maxSteps: 40,
          toolChoice,
          onFinish: async ({ response }) => {
            console.log(">>> streamText onFinish triggered.");
            const [, assistantMessage] = appendResponseMessages({
              messages: [message],
              responseMessages: response.messages,
            });

            if (action !== "update-assistant") {
              await insertMessage({
                threadId: thread.id,
                model: null,
                role: "user",
                parts: message.parts,
                attachments: [],
                id: message.id,
              });
            }

            await insertMessage({
              model: modelName,
              threadId: thread.id,
              role: "assistant",
              id: assistantMessage.id,
              parts: assistantMessage.parts as UIMessage["parts"],
              attachments: [],
            });
          },
        });

        const [logStream /* , forwardStream */] = result.fullStream.tee();

        logRawStreamChunks(logStream);

        result.mergeIntoDataStream(dataStream);

      },
      onError: (error: any) => {
        logger.error("Data stream error:", error);
        return JSON.stringify(error) || "Oops, an error occured!";
      },
    });
  } catch (error: any) {
    logger.error(error);
    return new Response(error.message || "Oops, an error occured!", {
      status: 500,
    });
  }
}
