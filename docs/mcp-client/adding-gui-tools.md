# Guide: Adding a New GUI Tool to MCP Client Chatbot

This guide outlines the steps required to integrate a new tool that renders custom UI elements in the chat interface, similar to the `metric_card` tool.

**Assumptions:**

*   You are using the Vercel AI SDK (`ai` package).
*   You are using Zod for schema validation.
*   The tool's primary function is to pass data to the frontend for rendering (Generative UI pattern).

**Steps:**

1.  **Define Tool Schema & Tool Logic (`src/ai/tools/<toolName>.ts`)**
    *   **Create Schema:** Define a Zod schema (`<toolName>Schema`) that specifies the parameters your tool expects (e.g., `title`, `columns`, `rows` for a table). Include descriptions for each parameter to help the AI understand how to use them.
    *   **Create Tool:** Use the `tool` helper from the `ai` package to define the tool (`<toolName>Tool`).
        *   Provide a clear `description` explaining the tool's purpose and when the AI should use it.
        *   Assign your Zod schema to the `parameters` property.
        *   Implement the `execute` function. For GUI tools, this function usually just validates the arguments against the schema and returns them. The actual rendering logic resides in the frontend component.
        ```typescript
        // Example: src/ai/tools/myGuiTool.ts
        import { z } from 'zod';
        import { tool as createTool } from 'ai';

        export const myGuiToolSchema = z.object({
          // ... define parameters with .describe() ...
        });

        export const myGuiTool = createTool({
          description: 'Description of what this tool does and when to use it.',
          parameters: myGuiToolSchema,
          execute: async (args) => args // Return args for frontend rendering
        });
        ```

2.  **Register the Tool in the API Route (`src/app/api/chat/route.ts`)**
    *   Import your newly created tool (`<toolName>Tool`) into the main chat API route file.
    *   Add the tool to the `allTools` object that is passed to the `streamText` function. Use a descriptive key (e.g., `my_gui_tool`).
    ```typescript
    // Example: src/app/api/chat/route.ts
    import { metricCardTool } from '@/ai/tools/metricCard';
    import { myGuiTool } from '@/ai/tools/myGuiTool'; // <-- Import new tool
    // ... other imports

    // ... inside POST handler ...
    const allTools = {
      ...mcpClientsManager.tools(), // Existing tools
      metric_card: metricCardTool,
      my_gui_tool: myGuiTool // <-- Add new tool
    };

    const result = await streamText({
        model,
        tools: allTools, // <-- Pass updated tools object
        // ... other streamText options
    });
    ```

3.  **Update the System Prompt (`src/lib/ai/prompts.ts`)**
    *   Modify the relevant system prompt (e.g., `SYSTEM_PROMPT_P3`) to instruct the AI on how and when to use the new tool.
    *   Include the tool name (e.g., `my_gui_tool`) in any tool reference sections.
    *   Clearly explain the purpose of the tool and the expected input format based on your Zod schema.
    *   Provide examples if necessary.
    *   Add rules about its usage (e.g., "Use `my_gui_tool` for displaying X, use `metric_card` for single numbers").

4.  **Create the Frontend Rendering Component (`src/components/message/<ToolName>Part.tsx`)**
    *   Create a new React component (e.g., `MyGuiToolPart.tsx`) responsible for rendering the UI based on the data received from the tool call.
    *   Import the Zod schema (`<toolName>Schema`) to infer the type of the `invocation.result`.
    *   Accept the `invocation` object (type `ToolInvocation<YourInferredResultType>`) as a prop.
    *   Inside the component, access the tool results from `invocation.result` and render the desired UI (e.g., using Shadcn UI components).
    *   Handle the case where `invocation.state` is not `'result'` (e.g., show a loading state or null).
    ```typescript
    // Example: src/components/message/MyGuiToolPart.tsx
    import { ToolInvocation } from 'ai';
    import { myGuiToolSchema } from '@/ai/tools/myGuiTool';
    import { z } from 'zod';
    // ... other imports (e.g., UI components)

    type MyGuiToolResult = z.infer<typeof myGuiToolSchema>;

    interface MyGuiToolPartProps {
      invocation: ToolInvocation<MyGuiToolResult>;
    }

    export const MyGuiToolPart = ({ invocation }: MyGuiToolPartProps) => {
      if (invocation.state !== 'result') return null; // Or loading indicator

      const { /* destructure parameters from invocation.result */ } = invocation.result;

      return (
        // ... JSX to render your custom UI ...
      );
    };
    ```

5.  **Integrate the Frontend Component (`src/components/message-parts.tsx`)**
    *   Import your new component (`MyGuiToolPart`) into `message-parts.tsx`.
    *   In the `ToolMessagePart` component, add a conditional rendering block for your new tool name (e.g., `my_gui_tool`). When the `toolName` matches, render your `MyGuiToolPart` component, passing the `part.toolInvocation`.
    *   **(Optional) Hide Generic Wrapper:** If you *only* want your custom component to display (and not the default tool invocation UI), add your tool's name (e.g., `'my_gui_tool'`) to the `hiddenTools` array near the top of the file.
    ```typescript
    // Example: src/components/message-parts.tsx
    import { MetricCardPart } from '@/components/message/MetricCardPart';
    import { MyGuiToolPart } from '@/components/message/MyGuiToolPart'; // <-- Import new part

    // ...

    const hiddenTools = ['metric_card', 'my_gui_tool']; // <-- Add to hide wrapper

    // ... inside ToolMessagePart component ...
    const toolName = part.toolInvocation.toolName;
    const toolArgs = part.toolInvocation.args;

    // ... existing logic ...

    return (
      <>
        {/* ... existing rendering ... */}

        {/* Custom Tool Rendering */}
        {toolName === 'metric_card' && <MetricCardPart invocation={part.toolInvocation} />}
        {toolName === 'my_gui_tool' && <MyGuiToolPart invocation={part.toolInvocation} />} // <-- Render new part

        {/* ... rest of component ... */}
      </>
    );
    ```

By following these steps, you can extend the chatbot's capabilities with new custom UI elements driven by AI tool calls. Remember to test thoroughly to ensure the AI uses the tool correctly and the UI renders as expected.
