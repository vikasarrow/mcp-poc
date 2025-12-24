
# PRD – Metric‑Card Replies in Chat

**Goal**  
Display key performance indicators (KPIs) as visually appealing **Metric Cards** inside the normal chat timeline.  
Implementation must use the **Vercel AI SDK – Generative User Interfaces** pattern.  
No custom JSON parsing, no schema/database changes.

---

## 1 · High‑level Flow

```mermaid
sequenceDiagram
    participant User
    participant useChat (client)
    participant /api/chat (Next.js route)
    participant streamText (AI SDK)
    participant LLM
    User->>useChat: ask “Total lettable area?”
    useChat->>/api/chat: POST {messages…}
    /api/chat->>streamText: { tools:{metric_card}, maxSteps:5 }
    streamText->>LLM: prompt + tools list
    LLM-->>streamText: tool-call(metric_card,…)
    streamText-->>/api/chat: tool-invocation part
    /api/chat-->>useChat: data-stream (tool-invocation)
    useChat-->>UI: message.parts includes metric_card payload
    UI->>MetricCardPart: render
```

---

## 2 · Requirements

| ID | Requirement | Must / Should |
|----|-------------|---------------|
| **R‑1** | Create **`metric_card`** tool (Zod schema: `title`, `value`, `unit?`, `trend?`) | **Must** |
| **R‑2** | Register tool in `/api/chat` and call `streamText({ tools, toolChoice:'auto', maxSteps≥2 })` | **Must** |
| **R‑3** | Enrich system prompt so LLM knows *when & how* to call `metric_card` | **Must** |
| **R‑4** | Build `<MetricCardPart>` React component (using shadcn `Card`) | **Must** |
| **R‑5** | Extend `PreviewMessage` switch to render MetricCardPart when `part.tool.name==='metric_card'` & `state==='result'` | **Must** |
| **R‑6** | Show skeleton loader while `state!=='result'` | Should |
| **R‑7** | Existing text / tool / step‑next rendering must keep working | **Must** |
| **R‑8** | Unit‑test schema validation | Should |
| **R‑9** | End‑to‑end test: ask “How many assets?” and see the card | **Must** |

---

## 3 · Implementation Guide

### 3.1 Back‑end

#### **Tool definition** `src/ai/tools/metricCard.ts`

```ts
import { z } from 'zod'
import { tool as createTool } from 'ai'

export const metricSchema = z.object({
  title:  z.string(),
  value:  z.number(),
  unit:   z.string().optional(),
  trend:  z.enum(['up', 'down']).optional()
})

export const metricCardTool = createTool({
  description: 'Display a KPI as a metric card',
  parameters:  metricSchema,
  execute:     async (args) => args        // identity – returns validated payload
})
```

#### **Chat route update**

```ts
import { metricCardTool } from '@/ai/tools/metricCard'

const result = await streamText({
  model: customModelProvider.getModel(modelName),
  messages,
  tools:     { metric_card: metricCardTool },
  toolChoice:'auto',
  maxSteps:  5,
  system:    combinedPrompt,
})
return result.toDataStreamResponse()
```

### 3.2 Prompt update

```
### Tool: metric_card
Call when presenting one KPI.

Example:
<tool name="metric_card">
{"title":"Lettable area","value":263000,"unit":"m²","trend":"up"}
</tool>
```

### 3.3 Front‑end

#### **MetricCardPart**

```tsx
// src/components/message/MetricCardPart.tsx
import { Card } from 'ui/card'
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react'

export const MetricCardPart = ({ invocation }) => {
  const { title, value, unit, trend } = invocation.result
  return (
    <Card className="p-4 flex flex-col gap-1 w-fit">
      <span className="text-sm text-muted-foreground">{title}</span>
      <span className="text-3xl font-bold">
        {value.toLocaleString()} {unit}
      </span>
      {trend && (
        <span className="flex items-center gap-1 text-xs">
          {trend === 'up'
            ? <ArrowUpRight size={12}/>
            : <ArrowDownLeft size={12}/>}
          {trend}
        </span>
      )}
    </Card>
  )
}
```

#### **PreviewMessage switch**

```tsx
if (part.type === 'tool-invocation'
    && part.tool.name === 'metric_card') {
  return part.state === 'result'
    ? <MetricCardPart key={key} invocation={part}/>
    : <SkeletonCard key={key}/>
}
```

#### **SkeletonCard**

```tsx
const SkeletonCard = () =>
  <Card className="p-4 w-40 h-14 bg-muted/40 animate-pulse rounded-2xl"/>
```

### 3.4 Testing checklist

| Test | Steps | Expected |
|------|-------|----------|
| **Schema** | call `execute({title:5})` | Validation error |
| **E2E** | ask “How many assets?” | Card shows “33 assets” |
| **Fallback** | remove tool from prompt | app still works, plain text |

---

## 4 · Acceptance Criteria

* Card renders within 500 ms after LLM completes.  
* Reloading page shows the card (stored in `parts`).  
* No console warnings / unhandled errors.  
* Disabling tool returns UI to original behaviour.

---

## 5 · Roll‑out Plan

1. Feature branch `feat/metric-card`.  
2. PR with unit & E2E tests → code‑review.  
3. Deploy to staging → QA.  
4. Merge, deploy behind prompt flag.  
5. Monitor logs for 48 h.

---

## 6 · Estimated Effort

| Task | Hours |
|------|-------|
| Backend tool & route | 2 |
| Front‑end component | 3 |
| Prompt + tests | 3 |
| QA / review | 2 |
| **Total** | **10 h** |

---

## 7 · Reference Docs

* Vercel AI SDK – Generative User Interfaces  
  <https://sdk.vercel.ai/docs/ai-sdk-ui/generative-user-interfaces>
* Tool‑calling pattern in chat  
  <https://sdk.vercel.ai/docs/ai-sdk-ui/generative-user-interfaces#tool-invocations>
