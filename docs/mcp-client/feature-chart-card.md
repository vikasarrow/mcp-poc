# Feature: Add Chart Card Tool (using Recharts)

This document outlines the steps required to implement a new GUI tool (`chart_card`) for displaying charts in the MCP client chatbot, using the Recharts library.

## TODO List

- [x] **1. Install Dependencies:**
  - Run `npm install recharts`.

- [x] **2. Define Tool Schema (`src/ai/tools/chartCard.ts`):**
  - Create the file.
  - Define Zod schemas for initial chart types (bar, line, pie, bubble/scatter) matching Recharts data structures.
  - Define the main `chartCardSchema` using `z.discriminatedUnion` based on `chartType`.
  - Implement the `chartCardTool` using `createTool`.

- [x] **3. Create Frontend Component (`src/components/message/ChartCardPart.tsx`):**
  - Create the file.
  - Import necessary Recharts components (`ResponsiveContainer`, specific charts, axes, etc.).
  - Infer `ChartCardResult` type from the schema.
  - Implement the `ChartCardPart` component.
  - Use a `switch` statement based on `invocation.result.chartType`.
  - Render the correct Recharts chart for each type, passing props.
  - Include standard chart elements (Grid, Tooltip, Legend, Axes).
  - Wrap in `<Card>` for consistent styling.

- [x] **4. Register Tool in API (`src/app/api/chat/route.ts`):**
  - Import `chartCardTool`.
  - Add it to the `allTools` object.

- [x] **5. Integrate into UI (`src/components/message-parts.tsx`):**
  - Add logic to `ToolMessagePart` to conditionally render `ChartCardPart` based on `toolName === 'chart_card'` and result availability.
  - Add `'chart_card'` to the `hiddenTools` array.

- [ ] **6. Update System Prompt (`src/lib/ai/prompts.ts`):**
  - Add `chart_card` to the GUI tools list.
  - Describe the tool's purpose and available `chartType`s (bar, line, pie, bubble).
  - Provide detailed JSON examples/schema descriptions for `chartProps` for each type.
  - Explain when to use charts.
  - Update rules/checklist.

- [ ] **7. Testing:**
  - Test AI generation for each chart type.
  - Verify correct rendering in the UI.
  - Check responsiveness, tooltips, legends.
