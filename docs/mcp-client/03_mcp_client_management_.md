# Chapter 3: MCP Client Management

In the [previous chapter](02_project_context_.md), we saw how **Project Context** helps organize chats and give the AI specific instructions for different tasks. Now, let's figure out how our chatbot can actually *do* things beyond just talking.

## What's the Problem? Our Chatbot Needs Skills!

Imagine our chatbot is like a very smart person who can understand and talk about anything, but they're stuck in a room with no hands or access to the outside world. They can discuss plans to bake a cake, but they can't actually mix the ingredients or turn on the oven. They can talk about the latest news, but they can't browse the web to find it.

Our chatbot, powered by intelligent AI models (as discussed in [Chapter 1: AI Model Abstraction](01_ai_model_abstraction_.md)), faces a similar limitation. It needs "tools" or "skills" to interact with the world outside the chat window – like browsing websites, accessing databases, or controlling other software.

These tools aren't usually part of the chatbot itself. They often run as separate programs or services. How can our chatbot find, connect to, and use these external tools?

## The Solution: The MCP Switchboard Operator

This is where **MCP Client Management** comes in. Think of it like a helpful **switchboard operator** working for the chatbot.

*   **Specialist Services (MCP Servers):** These are the external programs that offer specific tools. For example:
    *   A "Web Browser" server that can open websites (like `playwright-mcp`).
    *   A "Database" server that can query data.
    *   A "File System" server that can read files.
    These servers speak a special language called **MCP (Model Context Protocol)**, which is a standard way for AI tools to communicate.
*   **The Switchboard Operator (MCP Client Manager):** This component inside our chatbot application keeps a directory of all available MCP Servers. It knows how to connect the chatbot to the right server when a specific tool is needed.
*   **The Connection Lines (MCP Clients):** For each MCP Server the chatbot wants to use, the Manager establishes a dedicated connection line, called an **MCP Client**. This client handles the actual back-and-forth communication with that specific server using the MCP language.

So, MCP Client Management is the system responsible for:

1.  **Knowing** which external tool servers (MCP Servers) exist.
2.  **Connecting** to these servers (creating MCP Clients).
3.  **Managing** these connections (connecting, disconnecting, handling errors).
4.  **Telling** the rest of the chatbot (especially the AI) which tools are available through these connections.
5.  **Routing** requests from the chatbot to the correct server when it wants to use a tool.

This ensures the chatbot can leverage external capabilities without its core logic needing to know the messy details of how each tool server works internally or whether it's running on the same computer (`stdio`) or across the internet (`sse`).

## How it Works in `mcp-client-chatbot`

Let's see how this "switchboard" operates within our project.

**1. Telling the Chatbot About the Servers (Configuration)**

First, the switchboard operator needs a directory of available services. We provide this information through configuration.

*   **UI Setup:** The easiest way is through the app's web interface, usually on an "MCP" or "Tools" page (like `/mcp`). Here you can add new servers, specifying their name and connection details.
    ![mcp-config](./docs/images/mcp-config.gif)
*   **File Setup:** This configuration is stored in a file named `.mcp-config.json` in the project's root directory. You can also edit this file directly.

There are two main ways a server can run, which affects the configuration:

*   **`stdio` (Standard Input/Output):** The tool server is a program running directly on the *same machine* as the chatbot application. The chatbot communicates with it by sending text messages back and forth through the program's standard input and output streams (like typing commands in a terminal).
*   **`sse` (Server-Sent Events):** The tool server is running somewhere else, accessible via a web URL. The chatbot communicates with it over the network using a standard web technology called Server-Sent Events.

Here's a simplified example of what the configuration might look like in `.mcp-config.json`:

```json
// Simplified from: .mcp-config.json
{
  "playwright": { // A friendly name for this server
    "command": "npx", // The program to run (for stdio)
    "args": ["playwright-mcp"] // Arguments for the command
    // Type: stdio (inferred from presence of "command")
  },
  "remote-database": { // Another server
    "url": "https://my-database-tool.example.com/mcp", // URL (for sse)
    "headers": { // Optional authentication headers
      "Authorization": "Bearer some-secret-token"
    }
    // Type: sse (inferred from presence of "url")
  }
}
```

*   **Explanation:** We define two servers: `playwright` (which uses `stdio` to run the `playwright-mcp` tool locally) and `remote-database` (which uses `sse` to connect to a remote URL).

**2. Managing the Connections (`mcpClientsManager`)**

The central "switchboard operator" in our code is the `mcpClientsManager`. It lives in `src/app/api/mcp/mcp-manager.ts`.

*   **Initialization:** When the chatbot application starts, the `mcpClientsManager` reads the configuration (from `.mcp-config.json` via `src/lib/ai/mcp/fb-mcp-config-storage.ts`).
*   **Creating Clients:** For each server defined in the config, it creates an `MCPClient` instance (`src/lib/ai/mcp/create-mcp-client.ts`).
*   **Connecting:** It then tries to connect each `MCPClient` to its corresponding MCP Server.
*   **Tracking Status:** It keeps track of whether each connection is `connected`, `disconnected`, or `loading`, and stores any errors.
*   **Listing Tools:** Once connected, each `MCPClient` asks its server which tools it provides and reports this back to the `mcpClientsManager`.

```typescript
// Simplified Concept: How the manager might be used internally
import { mcpClientsManager } from "./mcp-manager"; // The manager instance
import { type MCPServerConfig } from "app-types/mcp"; // Type definitions

// Example: Adding a client when config changes (conceptual)
async function handleNewServerConfig(name: string, config: MCPServerConfig) {
  console.log(`Switchboard: Adding connection for '${name}'...`);
  // The manager creates the client and attempts to connect
  await mcpClientsManager.addClient(name, config);
  console.log(`Switchboard: Connection attempt for '${name}' finished.`);
}

// Example: Getting info about all current connections
function checkAllConnections() {
  const clientInfos = mcpClientsManager.getClients().map(client => client.getInfo());
  console.log("Switchboard Status:");
  clientInfos.forEach(info => {
    console.log(`- ${info.name}: ${info.status} (${info.toolInfo.length} tools)`);
  });
  // Output might look like:
  // Switchboard Status:
  // - playwright: connected (5 tools)
  // - remote-database: disconnected (0 tools)
}
```

*   **Explanation:** The `mcpClientsManager` handles the lifecycle of connections. Functions like `addClient` create and connect a new line, while `getClients` lets other parts of the application check the status and available tools.

**3. Making Tools Available to the AI**

The whole point is to let the AI use these tools. How does that happen?

*   The `mcpClientsManager` gathers all the tools available from all *connected* clients.
*   It provides this list of tools (with names, descriptions, and expected inputs) to the core chat logic, which uses the [Chat Core / Vercel AI SDK Integration](04_chat_core___vercel_ai_sdk_integration_.md).
*   The Vercel AI SDK includes this tool information when sending the user's message to the AI model.
*   The AI model can then decide if it needs to use one of the available tools to fulfill the user's request.

```typescript
// Simplified Concept: Passing tools to the AI SDK
import { streamText } from 'ai';
import { mcpClientsManager } from 'api/mcp/mcp-manager'; // Our manager
import { customModelProvider } from 'lib/ai/models'; // From Chapter 1

async function handleUserMessage(userMessage: string, modelName: string) {
  const model = customModelProvider.getModel(modelName);

  // --- Get available tools from the 'switchboard' ---
  const availableTools = mcpClientsManager.tools();
  // --- availableTools might look like:
  // {
  //   'playwright/browse': { description: 'Opens a URL...', execute: ... },
  //   'playwright/get_content': { description: 'Gets page content...', execute: ... }
  //   // ... potentially tools from other connected servers
  // }

  const result = await streamText({
    model: model,
    messages: [{ role: 'user', content: userMessage }],
    // --- Tell the AI about the tools ---
    tools: availableTools,
  });

  // ... process the AI's response (which might include a tool call) ...
}
```

*   **Explanation:** The `mcpClientsManager.tools()` function provides a collection of all active tools. This collection is passed to the AI via the `streamText` function's `tools` option. The AI now knows it can request actions like `playwright/browse`.

**4. Executing a Tool Call**

If the AI decides to use a tool (e.g., "call the `playwright/browse` tool with URL `https://example.com`"), the Vercel AI SDK tells our backend code. Our backend then asks the `mcpClientsManager` to make the call.

```typescript
// Simplified from: src/app/api/mcp/actions.ts
import { mcpClientsManager } from "./mcp-manager";

// Action called when the AI decides to use a tool
export async function callMcpToolAction(
  mcpName: string, // e.g., "playwright"
  toolName: string, // e.g., "browse"
  input?: unknown, // e.g., { url: "https://example.com" }
) {
  console.log(`Switchboard: Routing tool call '${mcpName}/${toolName}'...`);

  // Find the correct client (connection line) via the manager
  const client = mcpClientsManager
    .getClients()
    .find((client) => client.getInfo().name === mcpName);

  if (!client) {
    throw new Error(`Switchboard: No connection found for '${mcpName}'`);
  }

  // Ask that specific client to execute the tool
  const result = await client.callTool(toolName, input);
  console.log(`Switchboard: Tool '${mcpName}/${toolName}' executed.`);
  return result; // Return the result from the tool server
}
```

*   **Explanation:** The `callMcpToolAction` acts like the final step of the switchboard operator. It takes the request (`mcpName`, `toolName`, `input`), finds the right `MCPClient` via the `mcpClientsManager`, and tells that client to send the command down the line to the actual MCP Server. The server performs the action and sends the result back.

## Under the Hood: A Quick Flow

Let's trace the process when you ask the chatbot: "Go to example.com and tell me the main heading."

```mermaid
sequenceDiagram
    participant UI as User Interface
    participant ChatAPI as Backend Chat API
    participant AISDK as AI SDK (Vercel)
    participant MCPMgr as MCP Manager
    participant PWClient as Playwright MCP Client
    participant PWServer as Playwright MCP Server

    UI->>ChatAPI: Send prompt: "Go to example.com..."
    ChatAPI->>MCPMgr: Get available tools()
    MCPMgr-->>ChatAPI: Return tools (incl. playwright/browse, playwright/get_content)
    ChatAPI->>AISDK: streamText({ prompt, tools })
    AISDK->>AI Model: Ask AI (with prompt & tools list)
    AI Model-->>AISDK: Respond: "Use tool 'playwright/browse', input: { url: 'https://example.com' }"
    AISDK->>ChatAPI: Signal tool call: browse('https://example.com')
    ChatAPI->>MCPMgr: callToolAction('playwright', 'browse', {url: '...'})
    MCPMgr->>PWClient: Find client 'playwright', callTool('browse', {url: '...'})
    PWClient->>PWServer: Send MCP request: { command: 'browse', args: {url: '...'} }
    PWServer->>PWServer: Open browser, navigate to example.com
    PWServer-->>PWClient: Send MCP response: { success: true, result: 'Page loaded' }
    PWClient-->>MCPMgr: Return result
    MCPMgr-->>ChatAPI: Return result
    ChatAPI->>AISDK: Provide tool result ('Page loaded')
    AISDK->>AI Model: Ask AI again (with tool result)
    AI Model-->>AISDK: Respond: "Use tool 'playwright/get_content'" (no input needed)
    AISDK->>ChatAPI: Signal tool call: get_content()
    ChatAPI->>MCPMgr: callToolAction('playwright', 'get_content', {})
    MCPMgr->>PWClient: callTool('get_content', {})
    PWClient->>PWServer: Send MCP request: { command: 'get_content' }
    PWServer->>PWServer: Extract main heading ("Example Domain")
    PWServer-->>PWClient: Send MCP response: { success: true, result: 'Example Domain' }
    PWClient-->>MCPMgr: Return result ('Example Domain')
    MCPMgr-->>ChatAPI: Return result
    ChatAPI->>AISDK: Provide tool result ('Example Domain')
    AISDK->>AI Model: Ask AI again (with heading result)
    AI Model-->>AISDK: Generate final text response: "The main heading is 'Example Domain'."
    AISDK-->>ChatAPI: Stream final response
    ChatAPI-->>UI: Stream response to display
```

1.  **Prompt:** You send the request via the UI.
2.  **Get Tools:** The Chat API asks the `MCP Manager` for all currently available tools.
3.  **AI Request:** The API sends your prompt and the list of tools (like `playwright/browse`, `playwright/get_content`) to the AI via the AI SDK.
4.  **AI Decides (Browse):** The AI determines it needs to browse the site first and asks to use the `playwright/browse` tool.
5.  **Tool Execution (Browse):** The Chat API receives this request and tells the `MCP Manager` to execute `playwright/browse`. The Manager routes this to the specific `Playwright MCP Client`.
6.  **MCP Communication (Browse):** The Client sends a formatted command over its connection (stdio in this case) to the `Playwright MCP Server`.
7.  **Server Action (Browse):** The Server receives the command, uses Playwright to open the URL, and sends a success message back.
8.  **Result Back (Browse):** The success message travels back through the Client, Manager, and API to the AI SDK.
9.  **AI Decides (Get Content):** The SDK informs the AI the page is loaded. The AI now decides it needs the content and asks to use `playwright/get_content`.
10. **Tool Execution (Get Content):** Steps 5-7 repeat for the `get_content` tool. The Server extracts the heading ("Example Domain") and sends it back.
11. **Final Response:** The SDK gives the extracted heading to the AI. The AI generates the final user-facing answer ("The main heading is 'Example Domain'.") and sends it back through the SDK and API to the UI.

The **MCP Client Management** system (Manager + Clients) acts as the crucial intermediary, connecting the AI's *intent* to use a tool with the external server that can actually *perform* the action.

## Diving Deeper into the Code

Let's look at a few key pieces more closely.

**1. Creating an MCP Client (`create-mcp-client.ts`)**

This is where the actual connection logic happens for a single server.

```typescript
// Simplified from: src/lib/ai/mcp/create-mcp-client.ts
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";
import type { MCPServerConfig } from "app-types/mcp"; // Config types
import { isMaybeStdioConfig, isMaybeSseConfig } from "./is-mcp-config";

export class MCPClient {
  private client?: Client; // The actual MCP SDK client
  private isConnected = false;
  // ... (toolInfo, error, log, locker)

  constructor(
    private name: string,
    private serverConfig: MCPServerConfig,
  ) { /* ... */ }

  async connect() {
    // ... (prevent concurrent connections, check if already connected)
    try {
      const mcpSdkClient = new Client({ name: this.name, version: "1.0.0" });
      let transport; // The communication channel

      // --- Choose transport based on config ---
      if (isMaybeStdioConfig(this.serverConfig)) {
        // For local programs
        transport = new StdioClientTransport({
          command: this.serverConfig.command,
          args: this.serverConfig.args,
          // ... environment setup ...
        });
      } else if (isMaybeSseConfig(this.serverConfig)) {
        // For remote URLs
        const url = new URL(this.serverConfig.url);
        transport = new SSEClientTransport(url, {
           requestInit: { headers: this.serverConfig.headers },
        });
      } else {
        throw new Error("Invalid server config type");
      }
      // ---

      await mcpSdkClient.connect(transport); // Attempt connection
      this.isConnected = true;
      this.client = mcpSdkClient;
      // ... (fetch tool list from server, create AI SDK tool wrappers) ...
    } catch (error) {
      // ... (handle errors, set isConnected to false) ...
    }
    // ... (release lock) ...
    return this.client;
  }

  async callTool(toolName: string, input?: unknown) {
    // Use the connected MCP SDK client to send the tool call
    return this.client?.callTool({
      name: toolName,
      arguments: input as Record<string, unknown>,
    });
  }

  // ... (disconnect, getInfo methods) ...
}

// Factory function
export const createMCPClient = (name: string, config: MCPServerConfig) => {
  return new MCPClient(name, config);
};
```

*   **Explanation:** The `MCPClient` class wraps the official `@modelcontextprotocol/sdk` client. Its `connect` method checks the `serverConfig` to decide whether to use `StdioClientTransport` (for local commands) or `SSEClientTransport` (for remote URLs). The `callTool` method simply passes the request to the underlying SDK client.

**2. The Manager (`create-mcp-clients-manager.ts`)**

This orchestrates all the individual `MCPClient` instances.

```typescript
// Simplified from: src/lib/ai/mcp/create-mcp-clients-manager.ts
import type { MCPServerConfig } from "app-types/mcp";
import { createMCPClient, type MCPClient } from "./create-mcp-client";
import type { MCPConfigStorage } from "./create-mcp-clients-manager"; // Storage interface
import { createMCPToolId } from "./mcp-tool-id"; // Helper for unique tool IDs

export class MCPClientsManager {
  // Stores active clients, mapping name to client instance
  protected clients = new Map<string, MCPClient>();
  private initialized = false;

  constructor(private storage?: MCPConfigStorage) { /* ... */ }

  async init() {
    if (this.initialized) return;
    if (this.storage) {
      // Load configs from storage (e.g., .mcp-config.json)
      const configs = await this.storage.loadAll();
      // Add and connect a client for each config found
      await Promise.all(
        Object.entries(configs).map(([name, serverConfig]) =>
          this.addClient(name, serverConfig)
        )
      );
    }
    this.initialized = true;
  }

  // Adds and connects a new client
  async addClient(name: string, serverConfig: MCPServerConfig) {
    // (Optional: Save to storage if not already there)
    // if (this.storage && !(await this.storage.has(name))) {
    //   await this.storage.save(name, serverConfig);
    // }

    const client = createMCPClient(name, serverConfig); // Create instance
    this.clients.set(name, client); // Store it in the map
    return client.connect(); // Initiate connection
  }

  // Returns all tools from *connected* clients, ready for AI SDK
  tools() {
    const allTools = {};
    for (const client of this.clients.values()) {
      if (client.getInfo().status === "connected") {
        // Prefix tool name with client name (e.g., "playwright/browse")
        for (const [toolName, tool] of Object.entries(client.tools)) {
          allTools[createMCPToolId(client.getInfo().name, toolName)] = tool;
        }
      }
    }
    return allTools;
  }

  // Removes a client, disconnects, and removes from storage
  async removeClient(name: string) {
    // (Optional: Remove from storage)
    // if (this.storage) { await this.storage.delete(name); }

    const client = this.clients.get(name);
    this.clients.delete(name); // Remove from map
    if (client) {
      await client.disconnect(); // Disconnect gracefully
    }
  }

  getClients() { // Get list of all managed clients
    return Array.from(this.clients.values());
  }

  // ... (refreshClient, cleanup methods) ...
}

// Factory function
export const createMCPClientsManager = (storage?: MCPConfigStorage) => {
  return new MCPClientsManager(storage);
};
```

*   **Explanation:** The `MCPClientsManager` uses a `Map` to hold all `MCPClient` instances. Its `init` method loads configurations from a `storage` provider (like the file-based one) and calls `addClient` for each. `addClient` creates the `MCPClient` and starts the connection. The crucial `tools()` method iterates through connected clients, collects their tools (prefixing them with the client name), and returns them in a format suitable for the AI SDK.

**3. Configuration Storage (`fb-mcp-config-storage.ts`)**

This handles saving and loading the server configurations to/from the `.mcp-config.json` file.

```typescript
// Simplified Concept from: src/lib/ai/mcp/fb-mcp-config-storage.ts
import type { MCPServerConfig } from "app-types/mcp";
import { readFile, writeFile } from "node:fs/promises";
import type { MCPConfigStorage } from "./create-mcp-clients-manager";
import { MCP_CONFIG_PATH } from "lib/const"; // Path to .mcp-config.json

export function createFileBasedMCPConfigsStorage(
  path: string = MCP_CONFIG_PATH
): MCPConfigStorage {
  const configs: Map<string, MCPServerConfig> = new Map();

  async function loadFromFile(): Promise<void> {
     try {
        const configText = await readFile(path, { encoding: "utf-8" });
        const loadedConfigs = JSON.parse(configText ?? "{}");
        configs.clear();
        Object.entries(loadedConfigs).forEach(([name, serverConfig]) => {
           configs.set(name, serverConfig as MCPServerConfig);
        });
     } catch (err) { /* ... handle file not found, parse errors ... */ }
  }

  async function saveToFile(): Promise<void> {
     // Convert map back to object and write to file
     await writeFile(path, JSON.stringify(Object.fromEntries(configs), null, 2));
  }

  return {
    async init(/* manager */): Promise<void> {
      await loadFromFile();
      // (Optional: Watch file for external changes using chokidar)
    },
    async loadAll(): Promise<Record<string, MCPServerConfig>> {
      return Object.fromEntries(configs); // Return current in-memory state
    },
    async save(name: string, config: MCPServerConfig): Promise<void> {
      configs.set(name, config);
      await saveToFile(); // Persist change
    },
    async delete(name: string): Promise<void> {
      configs.delete(name);
      await saveToFile(); // Persist change
    },
    async has(name: string): Promise<boolean> {
      return configs.has(name);
    },
  };
}
```

*   **Explanation:** This implementation of the `MCPConfigStorage` interface reads the JSON file into an in-memory `Map` during `init`. Methods like `save` and `delete` update both the map and the JSON file. This keeps the configuration persistent even if the application restarts.

**4. API Actions (`actions.ts`)**

These are server functions, often triggered by UI interactions, that use the `mcpClientsManager`.

```typescript
// Simplified from: src/app/api/mcp/actions.ts
"use server"; // Mark these as server-side functions

import type { MCPServerConfig } from "app-types/mcp";
import { mcpClientsManager } from "./mcp-manager"; // The singleton manager

// Get info for all clients (used by MCP management UI)
export async function selectMcpClientsAction() {
  return mcpClientsManager.getClients().map(client => client.getInfo());
}

// Add a new client configuration (called from UI form)
export async function insertMcpClientAction(name: string, config: MCPServerConfig) {
  // Delegate the actual work to the manager
  await mcpClientsManager.addClient(name, config);
}

// Remove a client (called from UI button)
export async function removeMcpClientAction(name: string) {
  await mcpClientsManager.removeClient(name);
}

// Manually connect a client (called from UI toggle)
export async function connectMcpClientAction(name: string) {
  const client = mcpClientsManager.getClients().find(c => c.getInfo().name === name);
  await client?.connect(); // Ask the specific client to connect
}

// Disconnect a client (called from UI toggle)
export async function disconnectMcpClientAction(name: string) {
  const client = mcpClientsManager.getClients().find(c => c.getInfo().name === name);
  await client?.disconnect(); // Ask the specific client to disconnect
}

// We already saw callMcpToolAction earlier!
```

*   **Explanation:** These server actions provide the bridge between user interactions in the frontend (like clicking "Add Server", "Delete", or "Connect") and the backend logic managed by `mcpClientsManager`. They essentially translate UI events into calls on the manager or specific clients.

## Conclusion

You've just learned about **MCP Client Management**, the "switchboard operator" system in `mcp-client-chatbot`. This crucial part allows our chatbot to gain new skills by connecting to external tool providers (MCP Servers).

We saw how:

*   Servers are defined via **configuration** (`stdio` or `sse`).
*   The **`mcpClientsManager`** finds, connects to, and manages these servers.
*   Individual **`MCPClient`** instances handle communication with each server.
*   Available **tools** are collected and passed to the AI.
*   Tool execution requests from the AI are routed back through the manager and clients to the correct server.

This abstraction layer makes it relatively simple to add new tools and capabilities to the chatbot without deeply modifying the core chat logic. It keeps things organized and manageable.

Now that we understand how the chatbot can talk to different AI models (Chapter 1), how conversations are organized (Chapter 2), and how it connects to external tools (this chapter), let's dive into the heart of the chat experience itself.

**Next Up:** Explore how messages flow, how the AI interaction is handled, and how the Vercel AI SDK ties it all together in [Chapter 4: Chat Core / Vercel AI SDK Integration](04_chat_core___vercel_ai_sdk_integration_.md).

---

Generated by [AI Codebase Knowledge Builder](https://github.com/The-Pocket/Tutorial-Codebase-Knowledge)