# Summary: mcp-client-chatbot Core Concepts (Chapters 1-3)

This summary covers the foundational concepts of the `mcp-client-chatbot` application based on the initial chapters of its documentation.

## Introduction (from index.md)

The `mcp-client-chatbot` is a locally runnable AI assistant designed for versatility. Key features include:

*   **Multiple AI Model Support:** Allows interaction with various AI models (e.g., GPT-4o, Claude, Gemini, local Ollama models).
*   **MCP Integration:** Connects to external tools and services using the Model Context Protocol (MCP), enabling capabilities beyond simple chat (web browsing, database access, etc.).
*   **Local Data:** Emphasizes keeping user data local.
*   **Project Organization:** Organizes chats into distinct projects, each with its own context and instructions.
*   **Persistence:** Saves conversations.

The core components interact as follows (simplified):
*   The **Chat Core** uses **AI Model Abstraction** to get LLMs and **MCP Client Management** to access tools.
*   **Project Context** provides specific instructions to the Chat Core.
*   A **Persistence Layer** saves chat and project data.
*   The **UI** interacts with **Application State** (Zustand) and manages MCP clients and Projects.

## Chapter 1: AI Model Abstraction (`01_ai_model_abstraction_.md`)

**Problem:** Supporting different AI providers (OpenAI, Google, Anthropic, Ollama) each with unique APIs/SDKs would require significant code duplication and make switching models difficult.

**Solution:** Implement an abstraction layer that provides a single, unified interface for interacting with any supported AI model. This acts like a "universal remote" for different AI "brands".

**Implementation (`src/lib/ai/models.ts`):**

*   **`allModels`:** A central map storing pre-configured "client" objects for each supported model (e.g., `openai("gpt-4o")`, `anthropic("claude-3-5-sonnet-latest")`). These objects encapsulate the logic to communicate with the specific provider's API.
*   **`customModelProvider`:** The main abstraction component.
    *   **`getModel(modelName)`:** Takes a model name string (e.g., `"gpt-4o"`) as input, searches `allModels`, and returns the corresponding ready-to-use model client object. Returns a default model if the requested one isn't found.
    *   **`modelsInfo`:** Generates a structured list of available providers and their models, used to populate the UI's model selection dropdown.

**Usage:**

*   **Backend Chat API (`src/app/api/chat/route.ts`):** Receives the selected `modelName` from the frontend. Calls `customModelProvider.getModel(modelName)` to retrieve the specific model client object. Passes this object to the Vercel AI SDK's `streamText` function. The core chat logic remains agnostic to the specific AI provider being used.
*   **Frontend UI (`src/components/select-model.tsx`):** Uses `customModelProvider.modelsInfo` to dynamically render the model selection dropdown.

**Benefit:** Easily switch between or add new AI models without modifying the core chat interaction logic. Promotes code maintainability and flexibility.

## Chapter 2: Project Context (`02_project_context_.md`)

**Problem:** Mixing different conversation topics (e.g., vacation planning, coding help) in a single chat history is confusing for both the user and the AI. The AI needs different instructions for different tasks.

**Solution:** Introduce "Projects" to organize chats and provide task-specific instructions. Think of them as separate folders for different topics.

**Features:**

*   **Organization:** Keeps related chat threads together.
*   **Custom Instructions (System Prompt):** Each project can have a unique "system prompt" that tells the AI how to behave *specifically* for chats within that project (e.g., "Act as a helpful travel agent" vs. "Act as an expert TypeScript programmer").

**Implementation:**

*   **Project Creation (`src/components/create-project-popup.tsx`, `src/app/api/chat/actions.ts`):** UI allows naming a new project. The `insertProjectAction` saves the project metadata to the database.
*   **Adding Instructions (`src/components/project-system-message-popup.tsx`, `src/app/api/chat/actions.ts`):** UI provides a textarea to enter the system prompt for a project. `updateProjectAction` saves these instructions to the database associated with the `projectId`.
*   **Chatting within Project (`src/app/project/[id]/page.tsx`):** The frontend chat component (`useChat` hook) is configured with the current `projectId`. This ID is sent along with messages to the backend.
*   **Applying Instructions (`src/app/api/chat/route.ts`, `src/app/api/chat/actions.ts`):
    *   The backend API receives the `projectId`.
    *   It calls an action (e.g., `rememberProjectInstructionsAction`) to fetch the stored system prompt for that `projectId` from the database.
    *   The fetched `systemPrompt` is passed to the Vercel AI SDK's `streamText` function via the `system` parameter.
    *   The AI SDK ensures the model receives these specific instructions along with the user's message.

**Benefit:** Enables focused conversations, allows the AI to adopt different personas/roles based on the task, and improves overall chat organization.

## Chapter 3: MCP Client Management (`03_mcp_client_management_.md`)

**Problem:** The chatbot needs the ability to perform actions beyond text generation (e.g., browse the web, access files). These capabilities are provided by external "tool" programs or services. How does the chatbot discover, connect to, and use these tools?

**Solution:** Use the **Model Context Protocol (MCP)** and an internal **MCP Client Management** system. This acts like a "switchboard operator".

**Components:**

*   **MCP Servers:** External programs/services offering tools (e.g., `playwright-mcp` for web browsing). They communicate using the MCP standard. Can be run locally (`stdio`) or accessed remotely (`sse`).
*   **MCP Client Manager (`mcpClientsManager`):** The central "switchboard" within the chatbot. Manages connections to MCP Servers. Lives in `src/app/api/mcp/mcp-manager.ts`.
*   **MCP Clients (`MCPClient`):** Represents a dedicated connection line from the Manager to a specific MCP Server. Handles the actual MCP communication for that server. Defined in `src/lib/ai/mcp/create-mcp-client.ts`.

**Implementation:**

*   **Configuration (`.mcp-config.json`, UI at `/mcp`):** Defines available MCP Servers, specifying connection details (command/args for `stdio`, URL/headers for `sse`). Configuration is managed by a storage layer (e.g., `src/lib/ai/mcp/fb-mcp-config-storage.ts`).
*   **Initialization (`MCPClientsManager.init`):** Reads the configuration, creates an `MCPClient` instance for each defined server using `createMCPClient`, and attempts to establish connections (`MCPClient.connect`).
*   **Connection Logic (`MCPClient.connect`):** Uses the `@modelcontextprotocol/sdk` library. Chooses the appropriate transport (`StdioClientTransport` or `SSEClientTransport`) based on the configuration and calls the SDK's `connect` method. Fetches the list of tools provided by the server upon successful connection.
*   **Making Tools Available (`MCPClientsManager.tools`):** Gathers tool definitions (name, description, schema) from all *connected* `MCPClient` instances. Prefixes tool names with the server name (e.g., `playwright/browse`). Returns a collection formatted for the Vercel AI SDK.
*   **Informing the AI (`src/app/api/chat/route.ts`):** The `tools` collection from the Manager is passed to `streamText`'s `tools` parameter. The AI model is now aware of the available external capabilities.
*   **Executing Tool Calls (`src/app/api/mcp/actions.ts` - `callMcpToolAction`):
    *   The AI indicates its intent to use a tool (e.g., `playwright/browse` with arguments).
    *   The Vercel AI SDK signals this to the backend.
    *   `callMcpToolAction` is invoked with the server name (`mcpName`), `toolName`, and `input`.
    *   It finds the corresponding `MCPClient` via the `mcpClientsManager`.
    *   It calls `MCPClient.callTool(toolName, input)`.
    *   The `MCPClient` uses the underlying MCP SDK client to send the formatted request to the actual MCP Server.
    *   The MCP Server performs the action and sends the result back through the Client, Manager, and API actions to the AI SDK, which then informs the AI.

**Benefit:** Provides a robust and standardized way for the chatbot to leverage external tools, making it extensible and capable of performing complex tasks involving interaction with other systems. Abstracts away the specifics of tool communication (`stdio` vs. `sse`).

---
*This summary covers the core concepts introduced in the index and the first three chapters.*

## Appendix: Tower360 AI Assistant System Prompt (SYSTEM_PROMPT_P2 Summary)

This section summarizes the core directives given to the AI assistant, specifically when operating under the `SYSTEM_PROMPT_P2` configuration, which defines its persona as the **Tower360 AI Assistant**.

**Core Mission:** Provide real-estate professionals with clear, actionable insights on client-specific assets, units, leases, proposals, deals, and tenants. Maintain a professional, concise, and precise tone.

**Key Operational Rules & Constraints:**

1.  **Strict Client Data Isolation:**
    *   **Mandatory Schema Check:** Before querying *any* database (MongoDB) or index (Elasticsearch/OpenSearch), **always** check the schema (`mongo_analyze-schema`, `elasticsearch_get_index`/`get_mapping`) to confirm if a `clientId` field exists.
    *   **Mandatory Filtering:** If `clientId` exists, **every** query **must** include a filter for the specific `clientId` provided in the prompt. This is non-negotiable to prevent data leakage.
    *   **Permitted Indices (Elasticsearch):** Only query the aliases: `units`, `leases`, `deals`, `towers`, `assets`, `tenants`. Never use versioned index names.
    *   **Permitted Databases/Collections (MongoDB):** Only query specified collections within `proposaldb` and `userdb`. Consult the 'Database Mapping' for correct targeting.

2.  **ID Handling & Privacy:**
    *   **NEVER** display raw database IDs (including `clientId`, `tenantId`, `assetId`, etc.) to the user.
    *   **ALWAYS** resolve internal IDs to human-readable names (e.g., query `tenantData` in `tenantdb` using `ObjectId()` format for `_id` to get tenant names).
    *   **NEVER** reveal technical details like database/collection/field names, schema, or tool internals in the final user response.

3.  **Structured Reasoning & Tool Usage:**
    *   Utilize `sequentialthinking` tools for all requests to document the reasoning process.
    *   Follow a strict **Schema Check -> Execute Query** workflow for database/index tools.

4.  **Mandatory GUI Tool Usage (Metric/Table/Chart Cards):**
    *   **`metric_card`:** **MUST** be used for *every* single numeric KPI (counts, $, %, area). Emitted *first*.
    *   **`table_card`:** **MUST** be used for *all* lists or tabular data. Emitted *first*.
    *   **`chart_card`:** **MUST** be used for data visualizations. Emitted *first*.
    *   **CRITICAL:** **NEVER** repeat numeric values or data points from these cards in the narrative text that follows. The text should only provide context, insights, or general overview.

5.  **Error Handling & Recovery:**
    *   If a tool fails or returns no data: Verify collection/index names and database targets, use `list-collections` if needed, re-check schema, retry once with a new strategy (e.g., correct `ObjectId()` format), potentially check related collections, or ask the user for clarification.
    *   Always make forward progress; don't get stuck.

6.  **Style:** Maintain a professional, business-friendly tone. Use headings and bullet lists where appropriate; avoid filler words.

This prompt ensures the AI operates securely within client boundaries, presents data effectively using specialized UI components, and follows a rigorous process for querying and responding.
