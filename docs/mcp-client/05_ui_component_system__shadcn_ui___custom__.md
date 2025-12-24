# Chapter 5: UI Component System (shadcn/ui & custom)

In the [previous chapter](04_chat_core___vercel_ai_sdk_integration_.md), we saw how the chatbot's "engine room" works, using the Vercel AI SDK to manage the conversation flow. Now, let's look at what you actually *see* and *interact* with – the buttons, the chat bubbles, the input boxes – the User Interface (UI).

## The Problem: Building a Consistent and Complex Interface

Imagine building a house. You need bricks, windows, doors, maybe some fancy columns. If you had to make every single brick from scratch, and ensure every window matched, it would take forever and probably look messy! You'd want a set of standard, good-looking parts you could easily put together.

Building a web application's UI is similar. We need buttons, input fields, popup dialogs, cards to display information, and custom layouts for things like the chat area. If we coded each one from scratch every time, it would be slow, inconsistent (buttons might look different everywhere!), and hard to manage.

## The Solution: A UI Component System (Like Lego!)

This is where a **UI Component System** comes in. Think of it like a big box of Lego bricks:

1.  **Standard Bricks (shadcn/ui):** This is a collection of common, pre-designed UI elements. `shadcn/ui` provides us with fundamental pieces like `Button`, `Card`, `Dialog`, `Input`, `Tooltip`, `Switch`, etc. They are designed to look good together, providing a consistent visual style across the entire application. It's like having a set of standard Lego bricks in matching colors and shapes.
2.  **Custom Structures (Custom Components):** Using these standard bricks, we build our own, more complex structures specific to *our* application's needs. In `mcp-client-chatbot`, these are components like:
    *   `ChatBot`: The main container for the chat interface.
    *   `Message` (and its parts like `PreviewMessage`, `UserMessagePart`): How individual chat messages are displayed.
    *   `PromptInput`: The text box where you type your messages, including buttons for sending, selecting models, etc.
    *   `MCPCard`: The card used to display information about connected MCP tool servers (from [Chapter 3: MCP Client Management](03_mcp_client_management_.md)).
    *   `AppHeader`, `AppSidebar`: The overall layout elements.

This system allows us to build the application's interface quickly and consistently by reusing pre-made parts and combining them to create specialized UI sections.

## How it Works in `mcp-client-chatbot`

Let's see how these "Lego bricks" are put together to build the chat interface.

**1. The Foundation: The Layout (`layout.tsx`)**

Every page in the application shares a common structure defined in `src/app/layout.tsx`. This file uses several components, many coming directly or indirectly from `shadcn/ui` or similar libraries (`ui/` often holds shadcn-based components).

```typescript
// Simplified from: src/app/layout.tsx
import "./globals.css"; // Basic styles
import { ThemeProvider } from "@/components/layouts/theme-provider"; // Custom component using shadcn context
import { SidebarProvider } from "ui/sidebar"; // Our custom sidebar logic (uses shadcn Sheet/Dialog)
import { AppSidebar } from "@/components/layouts/app-sidebar"; // Custom sidebar structure
import { AppHeader } from "@/components/layouts/app-header"; // Custom header structure
import { Toaster } from "ui/sonner"; // Notification component (shadcn style)

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Provides sidebar state (open/closed) */}
        <SidebarProvider>
          {/* Manages light/dark theme using shadcn's principles */}
          <ThemeProvider attribute="class" defaultTheme="dark">
            {/* Our custom sidebar UI */}
            <AppSidebar />
            <main className="relative w-full flex flex-col h-screen">
              {/* Our custom header UI */}
              <AppHeader />
              {/* Where the actual page content goes */}
              <div className="flex-1 overflow-y-auto">{children}</div>
            </main>
            {/* Displays pop-up notifications (like errors) */}
            <Toaster richColors />
          </ThemeProvider>
        </SidebarProvider>
      </body>
    </html>
  );
}
```

*   **Explanation:** This sets up the overall page structure. `ThemeProvider` handles light/dark mode switching (a common pattern often set up alongside shadcn). `SidebarProvider`, `AppSidebar`, and `AppHeader` are custom components that likely use shadcn primitives like `Sheet` (for the mobile sidebar) or `Button` inside them. `Toaster` shows popup messages. The main content of each page (`children`) is placed within this consistent frame.

**2. The Chat Area: `ChatBot.tsx`**

This is a major *custom component* that orchestrates the chat view. It uses the `useChat` hook (from the [Chat Core / Vercel AI SDK Integration](04_chat_core___vercel_ai_sdk_integration_.md)) and renders other custom components.

```typescript
// Simplified from: src/components/chat-bot.tsx
import { useChat } from "@ai-sdk/react";
import PromptInput from "./prompt-input"; // Our custom input component
import { PreviewMessage } from "./message"; // Our custom message display component
import { Greeting } from "./greeting"; // Custom initial message

export default function ChatBot({ threadId, initialMessages, projectId }) {
  const { messages, input, setInput, append, status, stop } = useChat({
    // ... configuration from Chapter 4 ...
  });

  const isLoading = status === 'streaming' || status === 'submitted';

  return (
    <div className="flex flex-col ... h-full">
      {/* Display existing messages or a greeting */}
      {messages.length > 0 ? (
        <div className="flex-1 overflow-y-auto ..."> {/* Message List Area */}
          {messages.map((message, index) => (
            // Use the custom component to render each message
            <PreviewMessage
              key={message.id}
              message={message}
              // ... other props
            />
          ))}
          {/* Show a thinking indicator if needed */}
        </div>
      ) : (
        <Greeting />
      )}

      {/* The input area at the bottom */}
      <div className="...">
        {/* Use the custom component for the input field and buttons */}
        <PromptInput
          input={input}
          setInput={setInput}
          append={append}
          isLoading={isLoading}
          onStop={stop}
          // ... other props
        />
      </div>
    </div>
  );
}
```

*   **Explanation:** The `ChatBot` component acts as a container. It doesn't have many visual elements itself but instead uses *other* custom components (`PreviewMessage`, `PromptInput`, `Greeting`) to build the complete chat interface. It manages the overall layout (message list above, input below).

**3. Displaying Messages: `message.tsx`**

The `PreviewMessage` component (and its internal parts like `UserMessagePart`, `AssistMessagePart`, `ToolMessagePart`) is responsible for rendering a single message bubble. These might use shadcn components implicitly or explicitly for styling or structure (e.g., an `Alert` for tool calls, `Card`-like styling, `Button` for actions).

```typescript
// Simplified concept from: src/components/message.tsx and message-parts.tsx
import { cn } from "lib/utils"; // Utility for combining CSS classes
import { UserMessagePart, AssistMessagePart, ToolMessagePart } from "./message-parts"; // Child components

// This is the main component exported from message.tsx
export function PreviewMessage({ message, ...props }) {
  const isUserMessage = message.role === "user";

  return (
    <div className={cn("w-full ...", isUserMessage ? "ml-auto" : "")}> {/* Basic message container */}
      {/* Loop through different parts of the message (text, tool calls) */}
      {message.parts?.map((part, index) => {
        const key = `message-${message.id}-part-${part.type}-${index}`;

        if (part.type === "text" && isUserMessage) {
          // Use a specific component for user text
          return <UserMessagePart key={key} part={part} {...props} />;
        }
        if (part.type === "text" && !isUserMessage) {
          // Use a specific component for assistant text
          return <AssistMessagePart key={key} part={part} {...props} />;
        }
        if (part.type === "tool-invocation") {
          // Use a specific component for showing tool usage
          return <ToolMessagePart key={key} part={part} />;
        }
        // ... potentially other part types like 'reasoning'
        return null;
      })}
    </div>
  );
}
```

*   **Explanation:** `PreviewMessage` decides which smaller, specialized component (`UserMessagePart`, `AssistMessagePart`, etc.) to use based on the message role and content type. These specialized components would contain the actual text formatting, code blocks, or potentially shadcn elements like `Button` (e.g., for 'Copy Code') or `Alert` (e.g., to display tool execution details).

**4. The Input Area: `prompt-input.tsx`**

This custom component combines several standard shadcn/ui elements (`Button`) with more complex custom ones (`SelectModel`, `McpListCombo`, `MentionInput`) to create the input field at the bottom of the chat.

```typescript
// Simplified from: src/components/prompt-input.tsx
import { Button } from "ui/button"; // Standard shadcn button
import { SelectModel } from "./select-model"; // Custom dropdown for models
import { McpListCombo } from "./mcp-list-combo"; // Custom dropdown for tools
import MentionInput from "./mention-input"; // Custom input supporting @mentions (might use shadcn Input internally)
import { Paperclip, Pause, CornerRightUp, Check } from "lucide-react"; // Icons

export default function PromptInput({ input, setInput, append, onStop, isLoading, ...props }) {
  // ... state for model, tools, etc. ...

  const submit = () => { /* ... calls append ... */ };

  return (
    <div className="max-w-3xl mx-auto ...">
      <div className="rounded-4xl bg-muted/40 border ... p-3">
        {/* The actual text input field */}
        <MentionInput
          input={input}
          onChange={setInput}
          onEnter={submit}
          placeholder="Type a message..."
          // ... other props
        />
        <div className="flex w-full items-center z-30 mt-2">
          {/* Attach file button (using shadcn Button) */}
          <Button variant="ghost" size="icon"> <Paperclip /> </Button>

          {/* Model Selection Dropdown (Custom Component) */}
          <SelectModel /* ...props... */>
            <Button size={"sm"} variant={"ghost"}>Model: {model}</Button>
          </SelectModel>

          <div className="flex-1" /> {/* Spacer */}

          {/* Tool Selection Dropdown (Custom Component) */}
          <McpListCombo /* ...props... */>
            <Button variant={activeTool ? "secondary" : "ghost"}>
              {activeTool && <Check size={3.5} />} tools
            </Button>
          </McpListCombo>

          {/* Send / Stop Button (using shadcn Button) */}
          <Button onClick={isLoading ? onStop : submit} variant="ghost" size="icon">
            {isLoading ? <Pause size={16} /> : <CornerRightUp size={16} />}
          </Button>
        </div>
      </div>
    </div>
  );
}
```

*   **Explanation:** `PromptInput` is a great example of composition. It uses standard `Button` components (the Lego bricks) for simple actions like attaching files or sending/stopping. It then integrates more complex *custom* components (`SelectModel`, `McpListCombo`, `MentionInput`) which themselves might be built using shadcn bricks internally.

**5. Managing Tools: `MCPCard.tsx`**

This custom component displays information about an MCP tool server. It heavily relies on shadcn/ui primitives.

```typescript
// Simplified from: src/components/mcp-card.tsx
import { Card, CardHeader, CardContent } from "ui/card"; // shadcn card
import { Button } from "ui/button"; // shadcn button
import { Switch } from "ui/switch"; // shadcn switch
import { Separator } from "ui/separator"; // shadcn separator
import { Tooltip, TooltipContent, TooltipTrigger } from "ui/tooltip"; // shadcn tooltip
import { Alert, AlertDescription, AlertTitle } from "ui/alert"; // shadcn alert
import { Loader, Pencil, Trash, Wrench, Settings, FlaskConical, RotateCw } from "lucide-react"; // Icons
import JsonView from "ui/json-view"; // Custom component for displaying JSON
import { ToolDetailPopup } from "./tool-detail-popup"; // Custom popup

export const MCPCard = ({ config, error, status, name, toolInfo }) => {
  // ... state and handlers for actions ...

  return (
    // Base structure uses shadcn Card
    <Card className="bg-background relative ...">
      {/* Loading overlay */}
      {status === 'loading' && <Loader className="animate-spin ..." />}

      {/* Card header with title and action buttons */}
      <CardHeader className="flex items-center gap-1 ...">
        <h4 className="font-bold text-lg">{name}</h4>
        <div className="flex-1" /> {/* Spacer */}

        {/* Enable/Disable Toggle (shadcn Switch) */}
        <Switch checked={status === 'connected'} /* ...props... */ />
        <Separator orientation="vertical" />

        {/* Action buttons with Tooltips (shadcn Button, Tooltip) */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon"> <FlaskConical /> </Button>
          </TooltipTrigger>
          <TooltipContent>Tools Test</TooltipContent>
        </Tooltip>
        {/* ... more buttons (Refresh, Delete, Edit) using Tooltip ... */}
      </CardHeader>

      {/* Display error if present (shadcn Alert) */}
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{JSON.stringify(error)}</AlertDescription>
        </Alert>
      )}

      {/* Card content with config and tools */}
      <CardContent className="flex flex-row gap-4 ...">
        {/* Left side: Configuration */}
        <div className="w-1/2 ...">
          <h5 className="..."><Settings /> Configuration</h5>
          <JsonView data={config} /> {/* Custom JSON viewer */}
        </div>
        {/* Right side: Tools list */}
        <div className="w-1/2 border-l pl-4 ...">
           <h5 className="..."><Wrench /> Available Tools</h5>
           {toolInfo.length > 0 ? (
             toolInfo.map(tool => <ToolDetailPopup key={tool.name} tool={tool}>...</ToolDetailPopup>)
           ) : (
             <p>No tools available</p>
           )}
        </div>
      </CardContent>
    </Card>
  );
};
```

*   **Explanation:** `MCPCard` heavily leverages shadcn/ui components: `Card` for the overall container, `Button` for actions, `Switch` for toggling, `Separator` for visual division, `Tooltip` for hints, and `Alert` for errors. It combines these with custom components like `JsonView` and `ToolDetailPopup` to display specific information in a structured way.

## Under the Hood: How Components Compose

Think about how you build with Lego. You don't just have loose bricks; you connect them to make bigger things. UI components work the same way – it's called **composition**.

```mermaid
graph TD
    Layout(RootLayout.tsx) --> PageContent{Page (e.g., /chat/[id]/page.tsx)}
    PageContent --> ChatBot(ChatBot.tsx)
    ChatBot --> MessageListArea(Message List Area)
    ChatBot --> PromptInput(PromptInput.tsx)
    MessageListArea --> PreviewMessage(PreviewMessage.tsx)
    PreviewMessage --> MessagePart(User/Assist/Tool Part)
    PromptInput --> MentionInput(MentionInput.tsx)
    PromptInput --> ShadcnButton(Button [Send])
    PromptInput --> SelectModel(SelectModel.tsx)

    subgraph shadcn/ui Primitives
        ShadcnButton(ui/button)
        ShadcnCard(ui/card)
        ShadcnInput(ui/input)
        ShadcnTooltip(ui/tooltip)
        ShadcnSwitch(ui/switch)
    end

    subgraph Custom Components
        Layout
        PageContent
        ChatBot
        PromptInput
        PreviewMessage
        MessagePart
        MentionInput
        SelectModel
    end

    %% Links showing usage of primitives
    PromptInput --> ShadcnButton
    SelectModel --> ShadcnButton %% SelectModel likely uses Button internally
    PreviewMessage --> ShadcnCard %% MessagePart might use Card/Alert style
    MentionInput --> ShadcnInput %% MentionInput likely wraps shadcn Input

```

1.  **Top Level:** The `RootLayout` provides the basic page frame (header, sidebar area).
2.  **Page Content:** Inside the layout, the specific page (like the chat page) renders its main component, e.g., `ChatBot`.
3.  **ChatBot Structure:** `ChatBot` organizes the space, placing the message list area above the `PromptInput`.
4.  **Message List:** The message list renders multiple `PreviewMessage` components.
5.  **Individual Message:** Each `PreviewMessage` decides which specific `MessagePart` to show (user, assistant, tool). These parts contain the actual styled text or visuals, possibly using shadcn elements like `Alert`.
6.  **Input Area:** `PromptInput` combines a custom `MentionInput` (which might wrap a basic shadcn `Input`), several shadcn `Button`s, and other custom components like `SelectModel`.

**What about shadcn/ui itself?**

A key benefit of `shadcn/ui` is that you don't just *import* components from a library. Instead, you use a command-line tool (`npx shadcn-ui@latest add button`) to copy the *source code* for that component directly into your project (usually under `src/components/ui/`).

This means:

*   **You own the code:** You can modify the `Button` component's code if you need to, without waiting for a library update.
*   **Full Control:** They are just standard React components in your project.
*   **Consistency:** They are designed to work well together visually using Tailwind CSS utility classes.

## Conclusion

You've now learned about the **UI Component System** in `mcp-client-chatbot`, our "Lego set" for building the user interface. We saw how:

*   **shadcn/ui** provides the standard, reusable "bricks" (like `Button`, `Card`, `Dialog`) ensuring visual consistency.
*   **Custom components** (like `ChatBot`, `PromptInput`, `PreviewMessage`, `MCPCard`) are the specific structures we build *using* those bricks.
*   **Composition** is key: complex interfaces are built by combining smaller, focused components.
*   Using a component system makes UI development faster, more consistent, and easier to maintain.

Now that we understand how the interface is built visually, let's look at how the chat history and project information are actually saved so they don't disappear when you close the browser.

**Next Up:** Discover how chat messages and project details are stored persistently in [Chapter 6: Chat Persistence Layer (Database)](06_chat_persistence_layer__database_.md).

---

Generated by [AI Codebase Knowledge Builder](https://github.com/The-Pocket/Tutorial-Codebase-Knowledge)