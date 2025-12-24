# Chapter 2: Project Context

In the [previous chapter](01_ai_model_abstraction_.md), we learned how `mcp-client-chatbot` can flexibly switch between different AI models using AI Model Abstraction. Now, let's talk about staying organized!

## The Problem: Juggling Different Topics

Imagine you're using the chatbot for two very different tasks at the same time: planning your next vacation and brainstorming ideas for a new coding project.

If you just have one long chat history, mixing messages about flight prices and variable names gets confusing fast! The chatbot might also get muddled, giving you coding advice when you ask about hotels, or vice-versa. Wouldn't it be better to keep these conversations separate and give the chatbot specific instructions for each task?

## The Solution: Projects!

This is where **Project Context** comes in. Think of Projects in `mcp-client-chatbot` like creating separate folders on your computer.

*   You might have a folder called "Vacation Planning".
*   You might have another folder called "Code Refactoring Project".

Inside each folder (Project), you can have multiple documents (Chat Threads).

**What makes Projects special?**

1.  **Organization:** They keep all chats related to a specific topic together.
2.  **Custom Instructions:** Each Project can have its *own* set of instructions (called a "system prompt") that tells the chatbot how to behave *only* for chats within that Project.

So, for your "Vacation Planning" Project, you could tell the chatbot: "You are a helpful travel agent. Focus on budget options and suggest family-friendly activities." For the "Code Refactoring" Project, you might instruct it: "You are an expert programmer specializing in TypeScript. Provide concise code examples and explain the benefits of suggested changes."

When you chat within the "Vacation Planning" Project, the chatbot acts like a travel agent. When you switch to the "Code Refactoring" Project, it acts like a programming expert, *without* you having to remind it every time!

## How Projects Work in `mcp-client-chatbot`

Let's see how you can use Projects in the application.

**1. Creating a Project**

You'll typically find a button or menu option to create a new Project. This usually opens a small window (a "popup") asking for a name.

```typescript
// Simplified concept from: src/components/create-project-popup.tsx

function CreateProjectPopup() {
  // ... (UI state management) ...
  const [name, setName] = useState(""); // State to hold the project name

  const handleCreate = async () => {
    // Calls a backend function to save the new project
    await insertProjectAction({ name });
    // ... (update UI, close popup, navigate) ...
  };

  return (
    // ... (Dialog UI) ...
    <Input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="eg. Vacation Planning"
    />
    <Button onClick={handleCreate}>Create</Button>
    // ...
  );
}
```

*   **Explanation:** When you type a name (like "Vacation Planning") and click "Create", the `handleCreate` function is called. It uses `insertProjectAction` (defined in `src/app/api/chat/actions.ts`) to tell the backend to save this new project in the [Chat Persistence Layer (Database)](06_chat_persistence_layer__database_.md).

**2. Adding Custom Instructions (System Prompt)**

Once a project is created, you can usually edit it to add custom instructions.

```typescript
// Simplified concept from: src/components/project-system-message-popup.tsx

function ProjectSystemMessagePopup({ projectId, currentInstructions }) {
  // ... (UI state management) ...
  const [systemPrompt, setSystemPrompt] = useState(currentInstructions || "");

  const handleSave = async () => {
    // Calls a backend function to update the project's instructions
    await updateProjectAction(projectId, {
      instructions: { systemPrompt },
    });
    // ... (update UI, close popup) ...
  };

  return (
    // ... (Dialog UI) ...
    <Textarea
      value={systemPrompt}
      onChange={(e) => setSystemPrompt(e.target.value)}
      placeholder="e.g., You are a helpful travel agent..."
    />
    <Button onClick={handleSave}>Save</Button>
    // ...
  );
}
```

*   **Explanation:** You type your specific instructions for the chatbot in the `Textarea`. When you click "Save", the `handleSave` function calls `updateProjectAction` (also from `src/app/api/chat/actions.ts`) to save these instructions (the `systemPrompt`) for that particular `projectId` in the database.

**3. Chatting within a Project**

When you navigate to a Project's page (e.g., `/project/your-project-id`) and start a new chat:

*   The application knows you're inside a specific project.
*   When you send your first message, the application includes the `projectId` along with your message and selected AI model.

```typescript
// Simplified concept from: src/app/project/[id]/page.tsx

function ProjectPage({ params }) {
  const projectId = params.id; // Get the project ID from the URL
  const { append } = useChat({
    // ... other useChat options ...
    // IMPORTANT: Tell the chat hook which project this chat belongs to
    body: { projectId: projectId /*, other data like model, tool */ },
    // ...
  });

  // When user sends input via PromptInput:
  // append({ role: 'user', content: userInput });
  // The `projectId` from `body` will be sent to the backend API.
}
```

*   **Explanation:** The `useChat` hook (part of the [Chat Core / Vercel AI SDK Integration](04_chat_core___vercel_ai_sdk_integration_.md)) is configured with the current `projectId`. This ID is automatically included when sending messages to the backend chat API (`/api/chat`).

**4. Applying the Instructions**

The backend chat API receives your message, the selected AI model name, and the `projectId`. It then does something like this:

```typescript
// Simplified concept from: /src/app/api/chat/route.ts & actions.ts

import { streamText, type CoreMessage } from "ai";
import { customModelProvider } from "lib/ai/models"; // From Chapter 1
import { rememberProjectInstructionsAction } from "@/app/api/chat/actions"; // Fetches instructions

export async function POST(request: Request) {
  const json = await request.json();
  const { messages, model: modelName, projectId } = json; // Get projectId

  let systemPrompt: string | undefined = undefined;

  // --- Fetch Project Instructions if projectId exists ---
  if (projectId) {
    const instructions = await rememberProjectInstructionsAction(projectId);
    systemPrompt = instructions?.systemPrompt;
  }
  // ---

  const model = customModelProvider.getModel(modelName); // Get the AI model

  // --- Send to AI, potentially including the system prompt ---
  const result = await streamText({
    model: model,
    messages: messages as CoreMessage[], // User's messages
    system: systemPrompt, // <-- Pass the specific instructions here!
    // ... other settings
  });
  // ---

  // ... (Return response stream to user) ...
}
```

*   **Explanation:**
    *   The API checks if a `projectId` was sent.
    *   If yes, it calls `rememberProjectInstructionsAction` (which likely uses `selectProjectById` from the [Chat Persistence Layer (Database)](06_chat_persistence_layer__database_.md)) to retrieve the saved instructions for that project.
    *   It gets the specific AI model using our [AI Model Abstraction](01_ai_model_abstraction_.md).
    *   Crucially, it passes the fetched `systemPrompt` to the `streamText` function (part of the [Chat Core / Vercel AI SDK Integration](04_chat_core___vercel_ai_sdk_integration_.md)). The AI SDK then ensures the AI model receives these instructions along with your message, guiding its response according to the Project's context.

## Under the Hood: A Quick Flow

Let's trace the journey when you chat within the "Vacation Planning" project:

```mermaid
sequenceDiagram
    participant UI as User Interface
    participant ChatAPI as Backend Chat API
    participant Actions as Backend Actions
    participant DB as Database
    participant AISDK as AI SDK (Vercel)

    UI->>ChatAPI: Send message ("Suggest budget flights") + projectId + modelName
    ChatAPI->>Actions: rememberProjectInstructionsAction(projectId)
    Actions->>DB: selectProjectById(projectId)
    DB-->>Actions: Return Project details (incl. systemPrompt: "Act as travel agent...")
    Actions-->>ChatAPI: Return instructions { systemPrompt: "..." }
    ChatAPI->>AISDK: streamText({ model, messages, system: "Act as travel agent..." })
    AISDK->>AISDK: Prepend system prompt to conversation for AI
    AISDK->>AI Model: Send request with instructions + message
    AI Model-->>AISDK: Generate response (as a travel agent)
    AISDK-->>ChatAPI: Stream response back
    ChatAPI-->>UI: Stream response to display
```

1.  **Send Message:** You type "Suggest budget flights" in the "Vacation Planning" project UI and hit send. The UI sends the message, the `projectId`, and the chosen `modelName` to the Backend Chat API.
2.  **Fetch Instructions:** The API calls an action (`rememberProjectInstructionsAction`) to get the instructions for this project ID.
3.  **Database Query:** The action asks the Database (`selectProjectById`) for the project's details.
4.  **Retrieve Instructions:** The Database returns the project information, including the saved system prompt ("Act as a travel agent...").
5.  **Pass to AI SDK:** The API calls the `streamText` function from the Vercel AI SDK, providing the AI model, your message, and the retrieved `system` prompt.
6.  **AI Communication:** The AI SDK formats the request correctly (often placing the system prompt at the beginning or in a special field) and sends it to the actual AI model.
7.  **Targeted Response:** The AI model, guided by the system prompt, generates a response focused on budget travel.
8.  **Display:** The response travels back through the SDK and API to your chat window.

The key is that the `projectId` allows the backend to fetch and apply the correct "rules" (system prompt) for that specific conversation context.

## Conclusion

You've now learned about **Project Context**! It's like having dedicated folders for your different chat topics. This feature helps you:

*   **Organize** your conversations effectively.
*   **Customize** the chatbot's behavior for specific tasks using **Custom Instructions (System Prompts)**.
*   Get more **relevant and focused** responses from the AI within the scope of a project.

Projects work by associating chats with a `projectId` and using that ID to retrieve and apply specific instructions when communicating with the AI model, leveraging the database and the AI SDK integration.

**Next Up:** Now that we understand models and project organization, let's look at how the chatbot interacts with external tools and manages its clients in [Chapter 3: MCP Client Management](03_mcp_client_management_.md).

---

Generated by [AI Codebase Knowledge Builder](https://github.com/The-Pocket/Tutorial-Codebase-Knowledge)