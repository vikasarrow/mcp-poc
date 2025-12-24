# Chapter 4: Chat Core / Vercel AI SDK Integration

In the [previous chapter](03_mcp_client_management_.md), we learned how the chatbot connects to external "tools" using **MCP Client Management**, giving it practical skills. Now, let's zoom into the very heart of the chat operation: How does the chatbot actually *process* your messages, talk to the AI, and get a response back to you?

## What's the Big Idea? The Chatbot's Engine Room

Imagine the chatbot is a sophisticated robot. We've seen its different "brains" ([AI Model Abstraction](01_ai_model_abstraction_.md)), how it organizes its tasks into "projects" ([Project Context](02_project_context_.md)), and how it can use external "limbs" or "senses" ([MCP Client Management](03_mcp_client_management_.md)).

But what connects all these parts? What actually takes your typed message, sends it to the brain, figures out if a limb needs to move, and then speaks the response back? That's the **Chat Core**.

Think of it as the chatbot's central nervous system and engine room combined. It's responsible for:

1.  **Receiving Input:** Getting the message you typed in the chat window.
2.  **Processing:** Figuring out which AI model to use, gathering any special instructions (like from the Project Context), and checking which tools are available.
3.  **AI Communication:** Sending all this information to the chosen AI model (like GPT-4o or Claude) using a special toolkit.
4.  **Handling Responses:** Receiving the AI's answer, which might come in piece by piece (streaming).
5.  **Orchestrating Tools:** If the AI wants to use a tool (like the web browser from Chapter 3), the Chat Core manages that request and sends the tool's result back to the AI.
6.  **Outputting:** Sending the final response back to the chat window for you to see.

To handle all this communication, especially talking to the different AI models and managing the streaming responses smoothly, our project relies heavily on a fantastic toolkit called the **Vercel AI SDK**.

## How it Works: Frontend Meets Backend via AI SDK

The Chat Core isn't just one file; it's a collaboration between the **frontend** (what you see and interact with in your browser) and the **backend** (the server-side code that does the heavy lifting). The Vercel AI SDK provides tools for both sides.

**1. The Frontend: Managing the Conversation (`useChat`)**

In the user interface, we need a way to keep track of the conversation history, know when the chatbot is thinking, handle the input box, and display new messages as they arrive. The Vercel AI SDK provides a special tool for React applications called the `useChat` hook.

```typescript
// Simplified from: src/components/chat-bot.tsx
import { useChat } from "@ai-sdk/react"; // The hook from Vercel AI SDK
import PromptInput from "./prompt-input";
import { PreviewMessage } from "./message";
import { appStore } from "@/app/store"; // Our Application State

function ChatBot({ threadId, initialMessages, projectId }) {
  // Get the selected AI model and tool status from the app state
  const [model, activeTool] = appStore((state) => [state.model, state.activeTool]);

  // --- Initialize the chat hook ---
  const {
    messages, // The list of messages in the chat
    input,    // The current value of the input box
    setInput, // Function to update the input box
    append,   // Function to send a message
    status,   // Current status ('idle', 'streaming', 'submitted')
    stop,     // Function to stop the AI response
    // ... other helpers
  } = useChat({
    id: threadId,            // Unique ID for this chat thread
    api: "/api/chat",        // The backend endpoint to send messages to
    initialMessages: initialMessages, // Load existing messages
    // --- Send extra info to the backend ---
    body: {
       model: model,         // Which AI model to use (e.g., "gpt-4o")
       activeTool: activeTool, // Should the AI consider using tools?
       projectId: projectId,   // The current project context (if any)
    },
    // ... error handling, etc. ...
  });
  // ---

  const isLoading = status === 'streaming' || status === 'submitted';

  return (
    <div>
      {/* Display messages */}
      <div>
        {messages.map((m) => <PreviewMessage key={m.id} message={m} />)}
        {/* Show thinking indicator if waiting for response */}
      </div>

      {/* The input box component */}
      <PromptInput
        input={input}
        setInput={setInput}
        append={append} // Connect the input's send action to useChat's append
        isLoading={isLoading}
        onStop={stop}
        // ...
      />
    </div>
  );
}
```

*   **Explanation:**
    *   We import `useChat` from `@ai-sdk/react`.
    *   We call `useChat()` and give it some configuration:
        *   `api: "/api/chat"`: This tells the hook where our backend chat engine lives.
        *   `body`: This lets us send extra information with every message, like the *name* of the selected AI model (from our [AI Model Abstraction](01_ai_model_abstraction_.md)), whether tools should be active (from [MCP Client Management](03_mcp_client_management_.md)), and the current project ID (from [Project Context](02_project_context_.md)).
    *   The hook gives us back useful things:
        *   `messages`: An array containing the entire chat history (ready to be displayed by our [UI Component System](05_ui_component_system__shadcn_ui___custom__.md)).
        *   `input`, `setInput`: To control the text input field.
        *   `append`: A function to call when the user hits "Send". It takes the user's message and automatically sends it to the backend API endpoint (`/api/chat`).
        *   `status`: Tells us if the chatbot is currently "idle", "submitted" (waiting), or "streaming" the response.
    *   The `PromptInput` component uses `input`, `setInput`, `append`, `isLoading`, and `onStop` to function correctly.

Essentially, `useChat` handles all the complicated frontend logic for managing a chat conversation.

**2. The Backend: Talking to the AI (`streamText`)**

When `useChat` calls the `/api/chat` endpoint, our backend code takes over. This is where the core interaction with the AI model happens, again using tools from the Vercel AI SDK.

```typescript
// Simplified from: src/app/api/chat/route.ts
import { streamText, type UIMessage } from "ai"; // Vercel AI SDK core function
import { customModelProvider } from "lib/ai/models"; // Our model abstraction (Ch 1)
import { mcpClientsManager } from "../mcp/mcp-manager"; // Our tool manager (Ch 3)
import { rememberProjectInstructionsAction } from "@/app/api/chat/actions"; // Project instructions (Ch 2)
import { SYSTEM_TIME_PROMPT } from "lib/ai/prompts"; // Basic system prompt

export async function POST(request: Request) {
  const json = await request.json();
  // --- Get data sent from useChat's 'body' ---
  const {
    messages,      // The conversation history from the frontend
    model: modelName, // The *name* of the desired AI model
    projectId,     // The ID of the current project (if any)
    activeTool,    // Should tools be considered?
  } = json as {
    messages: Array<UIMessage>;
    model: string;
    projectId?: string;
    activeTool?: boolean;
  };
  // ---

  // 1. Get the actual AI model object using our abstraction
  const model = customModelProvider.getModel(modelName);

  // 2. Fetch project-specific instructions (if any)
  const projectInstructions = projectId
    ? await rememberProjectInstructionsAction(projectId)
    : null;
  const systemPrompt = [SYSTEM_TIME_PROMPT, projectInstructions?.systemPrompt]
    .filter(Boolean) // Remove empty instructions
    .join("\n\n---\n\n"); // Combine base and project instructions

  // 3. Get the list of available tools from our MCP manager
  const tools = mcpClientsManager.tools(); // Gets tools like 'playwright/browse'
  const toolChoice = !activeTool ? "none" : "auto"; // Tell AI if it can use tools

  // --- 4. Call the AI using Vercel AI SDK's streamText ---
  const result = await streamText({
    model: model,          // The specific AI model object to use
    messages: messages,    // The conversation history
    system: systemPrompt,  // The combined system instructions
    tools: tools,          // The available tools the AI can use
    toolChoice: toolChoice,// Can the AI choose to use a tool?
    // ... other options like maxSteps ...
  });
  // ---

  // 5. Return the response as a stream back to the frontend
  return result.toDataStreamResponse();
}
```

*   **Explanation:**
    *   The backend API route receives the `messages` and the extra data (`modelName`, `projectId`, `activeTool`) sent by `useChat`.
    *   **Step 1:** It uses `customModelProvider.getModel(modelName)` (from [Chapter 1](01_ai_model_abstraction_.md)) to get the actual AI model object (like the specific object for GPT-4o or Claude).
    *   **Step 2:** It fetches any custom instructions associated with the `projectId` (using logic related to [Chapter 2](02_project_context_.md)) and combines them with a base system prompt.
    *   **Step 3:** It asks the `mcpClientsManager` (from [Chapter 3](03_mcp_client_management_.md)) for the list of currently available tools. It also determines the `toolChoice` based on whether the user enabled tools in the UI.
    *   **Step 4:** The magic happens here! It calls `streamText` from the Vercel AI SDK (`ai` package). This function takes all the prepared information:
        *   `model`: The specific AI model interface.
        *   `messages`: The chat history.
        *   `system`: The instructions for the AI.
        *   `tools`: The list of tools the AI knows about.
        *   `toolChoice`: Whether the AI is allowed to use tools.
    *   `streamText` handles the complex parts: formatting the request correctly for the specific AI provider (OpenAI, Anthropic, etc.), sending it, and receiving the response. Crucially, it handles **streaming**.
    *   **Step 5:** `result.toDataStreamResponse()` takes the streaming response from the AI and sends it back to the `useChat` hook on the frontend piece by piece.

**3. Streaming: Seeing the Response Appear Live**

Have you noticed how ChatGPT doesn't just dump the whole answer at once, but types it out word by word? That's **streaming**. It makes the chatbot feel much more responsive.

The `streamText` function handles this automatically. As the AI model generates the response, `streamText` sends each small chunk back to the `useChat` hook immediately. The `useChat` hook then updates the `messages` state on the frontend, causing the new words to appear in the chat window almost instantly. This avoids a long wait where nothing seems to be happening.

**4. Tool Usage: Letting the AI Act**

What happens if you ask the chatbot to do something requiring a tool, like "Browse example.com"?

1.  The backend passes the available tools (e.g., `playwright/browse`) to the AI via the `tools` option in `streamText`.
2.  The AI model (if it's smart enough) recognizes the request needs the `playwright/browse` tool.
3.  Instead of just text, the AI tells the Vercel AI SDK, "I need to call `playwright/browse` with the argument `url: 'https://example.com'`".
4.  The `streamText` function detects this tool call request. It pauses generating text and tells our backend code about the requested tool call.
5.  Our backend code (using the `callMcpToolAction` from [Chapter 3](03_mcp_client_management_.md)) executes the tool via the `mcpClientsManager`.
6.  The tool (Playwright MCP Server) runs, browses the page, and returns a result (e.g., "Page loaded successfully").
7.  Our backend code gives this tool result back to the `streamText` function.
8.  `streamText` sends the result back to the AI model, saying, "Okay, I called the tool, and here's what happened: 'Page loaded successfully'".
9.  The AI model now has the information it needed and continues generating its final text response (e.g., "Okay, I have loaded example.com. What would you like me to do next?").
10. `streamText` streams this final text response back to the frontend.

The Vercel AI SDK beautifully orchestrates this back-and-forth communication between the AI and our custom tools.

## Under the Hood: The Chat Flow

Let's trace a simple message ("Hello!") without tools involved:

```mermaid
sequenceDiagram
    participant UI as User Interface (ChatBot.tsx)
    participant useChat as useChat Hook (@ai-sdk/react)
    participant API as Backend API (/api/chat)
    participant AISDK as Vercel AI SDK (streamText)
    participant LLM as AI Language Model

    UI->>useChat: User types "Hello!" and presses Send (calls append)
    useChat->>API: POST /api/chat with messages, modelName, etc.
    API->>API: Get model object, system prompt
    API->>AISDK: Call streamText({ model, messages, system })
    AISDK->>LLM: Send formatted request ("Hello!")
    LLM-->>AISDK: Start streaming response ("Hi", " there", "!")
    AISDK-->>API: Forward stream chunks
    API-->>useChat: Send stream chunks back
    useChat-->>UI: Update 'messages' state with new chunks
    UI-->>UI: Display "Hi there!" progressively
```

1.  **Input:** You type "Hello!" and hit send in the UI (`PromptInput`).
2.  **Frontend Send:** The `PromptInput` calls the `append` function provided by `useChat`.
3.  **API Call:** `useChat` sends a POST request to `/api/chat` containing the messages array and the configured `body` (model name, etc.).
4.  **Backend Prep:** The API route gets the model object and any system prompts.
5.  **AI SDK Call:** The API route calls `streamText`, passing the model, messages, and system prompt.
6.  **AI Request:** `streamText` formats the request and sends it to the actual AI Language Model (e.g., OpenAI's API).
7.  **AI Response (Streaming):** The LLM starts generating the response ("Hi there!") and sends it back in small pieces (chunks).
8.  **Stream Forwarding:** `streamText` receives these chunks and sends them back through the API route.
9.  **Frontend Receive:** The API response stream reaches the `useChat` hook.
10. **UI Update:** `useChat` updates its internal `messages` state with the incoming text chunks.
11. **Display:** React re-renders the `PreviewMessage` component, showing the response appearing word by word.

The Vercel AI SDK (`useChat` and `streamText`) acts as the essential communication layer, simplifying this complex interaction.

## Conclusion

You've now explored the **Chat Core**, the engine powered by the **Vercel AI SDK** that drives the conversation in `mcp-client-chatbot`. You learned how:

*   The frontend uses the `useChat` hook to manage the chat state and send messages.
*   The backend API route uses `streamText` to interact with the AI model, handle system prompts, manage tools, and stream responses back.
*   Streaming provides a responsive user experience.
*   The AI SDK seamlessly integrates tool calls into the conversation flow.

This core integration is what makes the chatbot functional, connecting your input to the AI's "brain" and back again, while coordinating with other parts like project context and external tools.

With the engine understood, let's look at the parts you actually see and click on.

**Next Up:** Discover how the chat interface is built using reusable components in [Chapter 5: UI Component System (shadcn/ui & custom)](05_ui_component_system__shadcn_ui___custom__.md).

---

Generated by [AI Codebase Knowledge Builder](https://github.com/The-Pocket/Tutorial-Codebase-Knowledge)