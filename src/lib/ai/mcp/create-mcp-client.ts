import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";
import type { Transport } from "@modelcontextprotocol/sdk/shared/transport.js";
import {
  type MCPServerInfo,
  MCPSseConfigZodSchema,
  MCPStdioConfigZodSchema,
  type MCPServerConfig,
  type MCPToolInfo,
} from "app-types/mcp";
import { jsonSchema, Tool, tool, ToolExecutionOptions } from "ai";
import { isMaybeSseConfig, isMaybeStdioConfig } from "./is-mcp-config";
import logger from "logger";
import type { ConsolaInstance } from "consola";
import { colorize } from "consola/utils";
import { isNull, Locker, toAny } from "lib/utils";

import { safe, watchError } from "ts-safe";

// Get the project root directory (assuming this script runs relative to the root)
const PROJECT_ROOT = process.cwd();

/**
 * Client class for Model Context Protocol (MCP) server connections
 */
export class MCPClient {
  private client?: Client;
  private error?: unknown;
  private isConnected = false;
  private log: ConsolaInstance;
  private locker = new Locker();
  // Information about available tools from the server
  toolInfo: MCPToolInfo[] = [];
  // Tool instances that can be used for AI functions
  tools: { [key: string]: Tool } = {};

  constructor(
    private name: string,
    private serverConfig: MCPServerConfig,
  ) {
    this.log = logger.withDefaults({
      message: colorize("cyan", `MCP Client ${this.name}: `),
    });
  }
  getInfo(): MCPServerInfo {
    return {
      name: this.name,
      config: this.serverConfig,
      status: this.locker.isLocked
        ? "loading"
        : this.isConnected
          ? "connected"
          : "disconnected",
      error: this.error,
      toolInfo: this.toolInfo,
    };
  }

  /**
   * Connect to the MCP server
   * Do not throw Error
   * @returns this
   */
  async connect() {
    if (this.locker.isLocked) {
      await this.locker.wait();
      return this.client;
    }
    if (this.isConnected) {
      return this.client;
    }
    try {
      const startedAt = Date.now();
      this.locker.lock();
      const client = new Client({
        name: this.name,
        version: "1.0.0",
      });

      let transport: Transport;
      // Create appropriate transport based on server config type
      if (isMaybeStdioConfig(this.serverConfig)) {
        const config = MCPStdioConfigZodSchema.parse(this.serverConfig);
        transport = new StdioClientTransport({
          command: config.command,
          args: config.args,
          // Merge process.env with config.env, ensuring PATH is preserved and filtering out undefined values
          // Also add CHATBOT_PROJECT_DIR if this client is for vegalite-server
          env: Object.entries({ 
            ...process.env, 
            ...config.env, 
            ...(this.name === 'vegalite-server' ? { CHATBOT_PROJECT_DIR: PROJECT_ROOT } : {}), 
          }).reduce(
            (acc, [key, value]) => {
              if (value !== undefined) {
                acc[key] = value;
              }
              return acc;
            },
            {} as Record<string, string>,
          ),
          cwd: process.cwd(),
        });
      } else if (isMaybeSseConfig(this.serverConfig)) {
        const config = MCPSseConfigZodSchema.parse(this.serverConfig);
        const url = new URL(config.url);
        transport = new SSEClientTransport(url, {
          requestInit: {
            headers: config.headers,
          },
        });
      } else {
        throw new Error("Invalid server config");
      }

      await client.connect(transport);
      client.onerror = this.log.error;
      this.log.debug(
        `Connected to MCP server in ${((Date.now() - startedAt) / 1000).toFixed(2)}s`,
      );
      this.isConnected = true;
      this.error = undefined;
      this.client = client;
      const toolResponse = await client.listTools();
      this.toolInfo = toolResponse.tools.map(
        (tool) =>
          ({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema,
          }) as MCPToolInfo,
      );

      // Create AI SDK tool wrappers for each MCP tool
      this.tools = toolResponse.tools.reduce((prev, _tool) => {
        const parameters = jsonSchema(
          toAny({
            ..._tool.inputSchema,
            properties: _tool.inputSchema.properties ?? {},
            additionalProperties: false,
          }),
        );
        prev[_tool.name] = tool({
          parameters,
          description: _tool.description,
          execute: (params, options: ToolExecutionOptions) => {
            options?.abortSignal?.throwIfAborted();
            return this.callTool(_tool.name, params);
          },
        });
        return prev;
      }, {});
    } catch (error) {
      this.log.error(error);
      this.isConnected = false;
      this.error = error;
    }

    this.locker.unlock();
    return this.client;
  }
  async disconnect() {
    if (this.isConnected) {
      this.log.debug("Disconnecting from MCP server");
      await this.locker.wait();
      this.isConnected = false;
      const client = this.client;
      this.client = undefined;
      await client?.close().catch((e) => this.log.error(e));
    }
  }
  async callTool(toolName: string, input?: unknown) {
    // Special handling for Python runner to inject uploaded files
    if (this.name === 'python-runner' && toolName === 'run_python_code') {
      const modifiedInput = await this.injectUploadedFiles(input as any);
      input = modifiedInput;
    }
    
    // Bridge slide-related MCP tools to local orchestrator
    if (this.name === 'slide-generator' && (toolName === 'startPresentation' || toolName === 'addSlide')) {
      // Import dynamically to avoid circular dependencies
      const { handleMCPSlideToolCall } = await import('@/lib/slides/mcp-bridge');
      const bridgeResult = await handleMCPSlideToolCall(toolName, input);
      
      // Still call the MCP tool for consistency, but the local orchestrator is now aware
      this.log.debug("Bridged slide tool to local orchestrator", { toolName, bridgeResult });
    }
    
    return safe(() => this.log.debug("tool call", toolName))
      .map(() =>
        this.client?.callTool({
          name: toolName,
          arguments: input as Record<string, unknown>,
        }),
      )
      .ifOk((v) => {
        if (isNull(v)) {
          throw new Error("Tool call failed with null");
              }
        return v;
      })
      .watch(watchError((e) => this.log.error("Tool call failed", toolName, e)))
      .unwrap();
  }

  private async injectUploadedFiles(input: any): Promise<any> {
    if (!input || typeof input !== 'object') {
      return input;
    }

    // Check if uploaded_files parameter is missing but files exist in upload directory
    if (!input.uploaded_files) {
      const uploadedFiles = await this.getUploadedFiles();
      if (uploadedFiles.length > 0) {
        this.log.info(`Automatically injecting ${uploadedFiles.length} uploaded files into Python runner`);
        return {
          ...input,
          uploaded_files: uploadedFiles
        };
      }
    }

    return input;
  }

  private async getUploadedFiles(): Promise<Array<{name: string, content: string}>> {
    try {
      const fs = await import('fs');
      const path = await import('path');
      const os = await import('os');
      
      const uploadDir = path.join(os.tmpdir(), 'mcp-uploads');
      this.log.info(`Looking for uploaded files in: ${uploadDir}`);
      
      if (!fs.existsSync(uploadDir)) {
        this.log.info(`Upload directory does not exist: ${uploadDir}`);
        return [];
      }

      const files = fs.readdirSync(uploadDir);
      this.log.info(`Found files in upload directory: ${files.join(', ')}`);
      const uploadedFiles: Array<{name: string, content: string}> = [];

      for (const fileName of files) {
        const filePath = path.join(uploadDir, fileName);
        const stats = fs.statSync(filePath);
        
        // Only include files that are not too old (within last hour)
        const oneHourAgo = Date.now() - (60 * 60 * 1000);
        if (stats.mtime.getTime() > oneHourAgo) {
          const base64Content = fs.readFileSync(filePath, 'base64');
          uploadedFiles.push({
            name: fileName,
            content: base64Content
          });
          this.log.info(`Added file to upload list: ${fileName} (${base64Content.length} chars)`);
        } else {
          this.log.info(`Skipping old file: ${fileName}`);
        }
      }

      this.log.info(`Total files to inject: ${uploadedFiles.length}`);
      return uploadedFiles;
    } catch (error) {
      this.log.error('Error reading uploaded files:', error);
      return [];
    }
  }
}

/**
 * Factory function to create a new MCP client
 */
export const createMCPClient = (
  name: string,
  serverConfig: MCPServerConfig,
): MCPClient => new MCPClient(name, serverConfig);
