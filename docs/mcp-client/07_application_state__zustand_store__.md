# Chapter 7: Application State (Zustand Store)

Welcome to the final chapter! In the [previous chapter](06_chat_persistence_layer__database_.md), we learned how the application uses a database and Drizzle ORM to remember your chat history and project settings permanently, like the application's long-term memory. But what about the things happening *right now*? How does the app keep track of which chat thread you're currently viewing, which AI model you've selected in the dropdown, or whether the MCP tools are switched on *at this very moment*?

## The Problem: Keeping Everyone on the Same Page

Imagine our application is a busy command center. We have different operators (UI components) doing different jobs:

*   One operator is handling the message input box (`PromptInput`).
*   Another is displaying the chat messages (`ChatBot` and `PreviewMessage`).
*   A third operator is showing the list of chat threads in the sidebar (`AppSidebarThreads`).
*   A fourth is managing the connection status of MCP tools (`McpListCombo`).

Now, what happens if the operator at the input box selects the "claude-3-5-sonnet" model from the dropdown? How does the operator handling the chat messages know which model to tell the backend to use when you send your next message? How does the sidebar know which chat thread is currently active so it can highlight it?

Passing this information directly between components can get very messy, especially as the application grows. It's like trying to coordinate the command center by shouting instructions across the room – things get missed, and it's chaotic!

## The Solution: The Central Dashboard (Zustand Store)

This is where **Application State** management comes in, and in our project, we use a small, fast library called **Zustand** to handle it.

Think of the Zustand store as the **central dashboard** or **shared whiteboard** in our command center (`src/app/store.ts`). It holds all the important *current* information about the application's status in one place.

*   **What's the currently selected AI model?** It's on the dashboard.
*   **Which chat thread are we looking at right now?** Check the dashboard.
*   **Are the MCP tools enabled?** The dashboard knows.
*   **What's the list of available MCP servers and their status?** It's updated on the dashboard.
*   **Which project context are we in?** Look at the dashboard.

Any component (operator) can:

1.  **Read** information from the dashboard.
2.  **Update** information on the dashboard.

When information on the dashboard changes (like selecting a new model), Zustand automatically notifies any component that cares about that specific piece of information, so they can react and update themselves. This keeps the entire user interface consistent and synchronized without complex wiring between components.

**Short-Term Memory + Persistence:**

While the database (Chapter 6) is the long-term memory, the Zustand store is like the application's **short-term working memory**. However, Zustand has a neat trick: using `persist` middleware, it can automatically save *some* specific pieces of state (like your chosen AI model or whether tools are active) to the browser's `localStorage`. This means these few settings will still be there even if you close the tab and come back later, making it feel seamless.

## How it Works in `mcp-client-chatbot`

Let's see how this central dashboard (Zustand store) is set up and used.

**1. Defining the Dashboard (`appStore`)**

First, we define what information our dashboard needs to track.

```typescript
// Simplified from: src/app/store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware"; // For saving to localStorage
import { DEFAULT_MODEL } from "lib/ai/models"; // Default model from Ch 1
// ... other imports for types like ChatThread, Project, MCPServerInfo ...

// Define the shape of our state (what's on the dashboard)
export interface AppState {
  threadList: ChatThread[]; // List of all chat threads
  mcpList: MCPServerInfo[]; // Info about connected MCP servers (Ch 3)
  projectList: Omit<Project, "instructions">[]; // List of projects (Ch 2)
  currentThreadId: ChatThread["id"] | null; // ID of the currently viewed chat
  currentProjectId: Project["id"] | null; // ID of the current project context
  // user: User; // User info (simplified for this example)
  activeTool: boolean; // Are MCP tools enabled? (Ch 3)
  model: string; // Name of the currently selected AI model (Ch 1)
}

// Define actions to update the state (how to write on the dashboard)
export interface AppDispatch {
  mutate: (newStateChanges: Partial<AppState>) => void; // Function to update state
}

// Create the actual store
export const appStore = create<AppState & AppDispatch>()(
  // Use 'persist' to save some parts to localStorage
  persist(
    (set) => ({
      // Initial default values for the state
      threadList: [],
      projectList: [],
      mcpList: [],
      currentThreadId: null,
      currentProjectId: null,
      // user: getMockUserSession(),
      activeTool: true, // Tools are active by default
      model: DEFAULT_MODEL, // Start with the default model

      // The 'mutate' function allows components to update the state
      mutate: (newStateChanges) => set(newStateChanges),
    }),
    {
      name: "mc-app-store", // Name for the data in localStorage
      // Only save 'model' and 'activeTool' to localStorage
      partialize: (state) => ({
        model: state.model || DEFAULT_MODEL,
        activeTool: state.activeTool,
      }),
    },
  ),
);
```

*   **Explanation:**
    *   We define the `AppState` interface, listing all the pieces of information we want to track globally (like `currentThreadId`, `model`, `activeTool`).
    *   We use `create()` from Zustand to build the store.
    *   The `persist()` middleware wraps our store setup. It takes two arguments:
        *   A function that defines the initial state values and the `mutate` function. The `mutate` function is what components will call to update the state. It uses Zustand's `set` function internally.
        *   A configuration object:
            *   `name`: Sets the key used in the browser's `localStorage`.
            *   `partialize`: Specifies *which* parts of the state should be saved. Here, only `model` and `activeTool` are persisted. The `threadList`, `currentThreadId`, etc., are *not* saved by default and will reset when the page reloads (they are usually fetched fresh from the [Database](06_chat_persistence_layer__database_.md)).

**2. Reading from the Dashboard (Components using `appStore`)**

Now, how does a component read the selected model or the tool status from the store? It uses the `appStore` hook directly.

```typescript
// Simplified from: src/components/chat-bot.tsx
import { appStore } from "@/app/store"; // Import our store
import { useShallow } from "zustand/shallow"; // Hook to prevent unnecessary re-renders

function ChatBot({ threadId, projectId, initialMessages }) {
  // Read specific values from the store
  // 'useShallow' helps optimize performance when reading multiple values
  const [appStoreMutate, model, activeTool] = appStore(
    useShallow((state) => [state.mutate, state.model, state.activeTool]),
  );

  const { messages, input, setInput, append, status, stop } = useChat({
    // ... other useChat config from Chapter 4 ...
    // Pass the model and activeTool status read from the store to the backend API
    body: { id: threadId, model: model, activeTool: activeTool, projectId },
    // ...
  });

  // Use appStoreMutate to update the currentThreadId when the component mounts/unmounts
  useEffect(() => {
    appStoreMutate({ currentThreadId: threadId }); // Set current thread on mount
    return () => {
      appStoreMutate({ currentThreadId: null }); // Clear on unmount
    };
  }, [threadId, appStoreMutate]); // Dependencies for the effect

  // ... rest of the component rendering messages and PromptInput ...
  return (
    <div>
      {/* ... messages display ... */}
      <PromptInput /* ... props ... */ />
    </div>
  );
}
```

*   **Explanation:**
    *   The `ChatBot` component needs to know the selected `model` and `activeTool` status to send them to the backend via the `useChat` hook's `body` property (as seen in [Chapter 4](04_chat_core___vercel_ai_sdk_integration_.md)).
    *   It calls `appStore(selectorFunction)` to get data.
    *   The `selectorFunction` (`state => [state.mutate, state.model, state.activeTool]`) tells Zustand exactly which pieces of state this component needs.
    *   `useShallow` is a helper hook from Zustand that prevents the component from re-rendering if other parts of the state change, but the selected parts (`model`, `activeTool`) haven't.
    *   The component also uses `appStoreMutate` (which we got from the store) inside a `useEffect` hook to update the `currentThreadId` on the dashboard whenever the `threadId` prop changes.

**3. Writing to the Dashboard (Components using `mutate`)**

How does a component update the state? For example, how does the model selection dropdown update the central `model` state?

```typescript
// Simplified from: src/components/select-model.tsx
import { appStore } from "@/app/store"; // Import our store

function SelectModel({ /* ... currentModel, providers ... */ }) {
  // Get just the 'mutate' function from the store
  const appStoreMutate = appStore((state) => state.mutate);

  const handleSelectModel = (newModelName: string) => {
    // Call 'mutate' to update the 'model' in the central store
    appStoreMutate({ model: newModelName });
    // Because 'model' is persisted, this change will also be saved to localStorage!
  };

  return (
    // UI rendering for the dropdown menu...
    // When an option is clicked, call handleSelectModel(modelName)
    // ...
  );
}

// ---- Another Example: Toggling tools ----
// Simplified from: src/components/mcp-list-combo.tsx
function McpListCombo() {
  const [appStoreMutate, activeTool] = appStore(
     useShallow((state) => [state.mutate, state.activeTool]),
  );

  const toggleActiveTool = () => {
    // Update the 'activeTool' state in the store
    appStoreMutate({ activeTool: !activeTool });
    // This change is also persisted to localStorage.
  };

  return (
    // Popover UI...
    <Switch
      checked={activeTool}
      onCheckedChange={toggleActiveTool} // Call mutate when switch is toggled
    />
    // ... rest of the component ...
  );
}
```

*   **Explanation:**
    *   Components like `SelectModel` or `McpListCombo` get the `mutate` function from the `appStore`.
    *   When the user performs an action (clicks a model, toggles the switch), the component calls `appStoreMutate` with an object containing the state changes (e.g., `{ model: 'gpt-4o' }` or `{ activeTool: false }`).
    *   Zustand updates the central store.
    *   Zustand automatically notifies any *other* components that are listening to `model` or `activeTool` (like our `ChatBot` example) that the value has changed, causing them to re-render with the new data.
    *   Because `model` and `activeTool` are included in the `persist` middleware's `partialize` function, Zustand also automatically saves these new values to `localStorage`.

## Under the Hood: The Update Flow

Let's trace what happens when you select a new model in the `SelectModel` component:

```mermaid
sequenceDiagram
    participant SelectModel as SelectModel Component
    participant Zustand as Zustand Store (appStore)
    participant LocalStorage as Browser LocalStorage
    participant ChatBot as ChatBot Component

    SelectModel->>Zustand: User selects "gpt-4o", calls appStoreMutate({ model: 'gpt-4o' })
    Zustand->>Zustand: Update internal state: model = 'gpt-4o'
    Zustand->>LocalStorage: Persist middleware saves { model: 'gpt-4o' }
    Zustand->>ChatBot: Notify ChatBot (since it listens to 'model')
    ChatBot->>Zustand: Re-render, read updated state (model = 'gpt-4o')
    ChatBot->>ChatBot: Update its internal logic (e.g., configure useChat body)
```

1.  **User Action:** You click on "gpt-4o" in the `SelectModel` dropdown.
2.  **Call Mutate:** The `SelectModel` component calls `appStoreMutate({ model: 'gpt-4o' })`.
3.  **State Update:** Zustand updates its internal state, setting `model` to `"gpt-4o"`.
4.  **Persistence:** The `persist` middleware sees that `model` changed and saves the relevant part (`{ model: 'gpt-4o', activeTool: ... }`) to the browser's `localStorage`.
5.  **Notification:** Zustand checks which components are listening to the `model` state. It notifies the `ChatBot` component.
6.  **Component Re-render & Read:** The `ChatBot` component re-renders because the state it depends on changed. During the re-render, it calls `appStore(useShallow(...))` again and receives the new value `"gpt-4o"` for `model`.
7.  **Component Update:** The `ChatBot` component now uses the new model name when configuring the `useChat` hook, ensuring the next message sent will use "gpt-4o".

This clean, centralized flow ensures all parts of the application stay synchronized without direct component-to-component communication.

## Conclusion

You've reached the end of the tutorial! In this final chapter, you learned about **Application State** management using the **Zustand Store**. This central dashboard concept is crucial for:

*   Managing the application's **current status** (selected model, active chat, tool status).
*   Allowing different UI components to **read and write** shared state easily.
*   Keeping the UI **consistent and synchronized**.
*   **Persisting** key user preferences (like the chosen model) across sessions using `localStorage`.

Zustand provides a simple yet powerful way to handle global state, acting as the application's short-term memory and central coordination point, complementing the long-term memory provided by the [Chat Persistence Layer (Database)](06_chat_persistence_layer__database_.md).

Throughout this tutorial series, we've explored the key concepts behind `mcp-client-chatbot`:

1.  [AI Model Abstraction](01_ai_model_abstraction_.md): Flexibly using different AI models.
2.  [Project Context](02_project_context_.md): Organizing chats and providing custom instructions.
3.  [MCP Client Management](03_mcp_client_management_.md): Connecting to and using external tools.
4.  [Chat Core / Vercel AI SDK Integration](04_chat_core___vercel_ai_sdk_integration_.md): Handling the chat conversation flow.
5.  [UI Component System (shadcn/ui & custom)](05_ui_component_system__shadcn_ui___custom__.md): Building the user interface with reusable parts.
6.  [Chat Persistence Layer (Database)](06_chat_persistence_layer__database_.md): Saving chat history and projects permanently.
7.  [Application State (Zustand Store)](07_application_state__zustand_store_.md): Managing the application's current status.

We hope this journey has given you a solid understanding of how `mcp-client-chatbot` works and empowers you to explore, modify, and build upon it. Happy coding!

---

Generated by [AI Codebase Knowledge Builder](https://github.com/The-Pocket/Tutorial-Codebase-Knowledge)