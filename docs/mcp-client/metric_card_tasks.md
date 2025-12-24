# TODO List: Implement Metric Card Replies

This task list is based on the requirements outlined in `metric_card_prd.md`.

## Backend Tasks (API & AI)

- [x] **Define Tool Schema:** Create `metricSchema` (Zod object: title, value, unit?, trend?) in `src/ai/tools/metricCard.ts`. (R-1)
- [x] **Define Tool:** Create `metricCardTool` using `ai/tool` in `src/ai/tools/metricCard.ts`, using `metricSchema` and an identity `execute` function. (R-1)
- [x] **Register Tool:** Import `metricCardTool` in `/api/chat/route.ts` and add it to the `tools` object passed to `streamText` (key: `metric_card`). (R-2)
- [x] **Configure `streamText`:** Ensure `streamText` in `/api/chat/route.ts` is called with `toolChoice: 'auto'` and `maxSteps` is 2 or more. (R-2)
- [x] **Update System Prompt:** Modify the system prompt generation logic (where `combinedPrompt` is created) to include clear instructions and examples for the LLM on *when* and *how* to use the `metric_card` tool, including enforcement rules. (R-3)

## Frontend Tasks (UI Components)

- [x] **Create Metric Card Component:** Build `<MetricCardPart>` in `src/components/message/MetricCardPart.tsx`. Use `shadcn/ui` Card and display `title`, `value`, `unit`, and `trend` icon based on `invocation.result`. (R-4)
- [x] **Create Skeleton Loader:** Use existing `Skeleton` component inline within `ToolMessagePart` to show a placeholder while the tool result is loading. (R-6)
- [x] **Update Message Renderer:** Modify the `ToolMessagePart` component (`src/components/message-parts.tsx`) to:
    - [x] Check if `part.toolInvocation.toolName === 'metric_card'`. (R-5)
    - [x] If true, render `<MetricCardPart invocation={part.toolInvocation} />` when `result` exists. (R-5)
    - [x] If true, render `<Skeleton />` when `result` does not exist. (R-6)

## Testing & Verification

- [ ] **Schema Unit Test:** Add tests to verify `metricSchema` correctly validates valid inputs and rejects invalid ones (e.g., wrong types). (R-8)
- [ ] **E2E Test:** Create an end-to-end test case where a user asks a question expected to trigger the metric card (e.g., "How many assets?"), and assert that the `<MetricCardPart>` is rendered correctly with the expected data. (R-9)
- [ ] **Regression Test:** Manually verify or add automated tests to ensure that rendering of standard text messages, other tools, and multi-step interactions remains unaffected. (R-7)
    - **Note:** The issue causing previous tool UIs to disappear when new ones rendered has been fixed in `message.tsx`.
- [ ] **Prompt Fallback Test:** Temporarily remove the `metric_card` instructions from the system prompt and verify the application still functions correctly, displaying the KPI as plain text instead of a card.

## Process & Deployment

- [ ] **Create Branch:** Create feature branch `feat/metric-card`.
- [ ] **PR & Review:** Submit Pull Request with all changes and tests, obtain code reviews.
- [ ] **QA:** Deploy to staging environment for Quality Assurance testing.
- [ ] **Merge & Deploy:** Merge to main branch, deploy to production (potentially behind a feature/prompt flag initially).
- [ ] **Monitor:** Monitor application logs and performance for ~48 hours post-deployment.
