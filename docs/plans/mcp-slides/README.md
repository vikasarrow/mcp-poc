# Real-Time HTML Slide Generation & PPTX Export Plan

## Overview

Create an MCP-powered system that generates beautiful HTML slides in real-time during chat conversations and exports them as exact PPTX replicas.

## Architecture

### 1. Slide Generation MCP Server (mcp-slide-generator)

- **Purpose**: AI agent that generates HTML slides based on chat context
- **Technology**: TypeScript/Node.js MCP server
- **Key Features**:
  - Real-time slide generation triggered by chat events
  - Beautiful HTML templates with Tailwind CSS
  - Chart.js integration for data visualization
  - Context-aware slide creation based on conversation

### 2. Enhanced Chat UI Components

- **Side Panel**: Real-time slide preview (like Genspark.ai)
- **Slide Navigator**: Browse/edit generated slides
- **Export Controls**: One-click PPTX export
- **Live Updates**: Slides update as conversation progresses

### 3. Intelligent Slide Generation Pipeline

#### Phase 1: Context Analysis
- Monitor chat for slide-worthy content (data tables, charts, insights)
- Use AI to identify key information to visualize
- Determine optimal slide types (title, data, chart, comparison)

#### Phase 2: HTML Generation
- Generate complete HTML documents with:
  - Tailwind CSS for styling
  - Chart.js for visualizations
  - Responsive 16:9 layout
  - Professional business templates

#### Phase 3: Real-time Preview
- Display slides in side panel
- Allow inline editing
- Support drag-and-drop reordering
- Live style adjustments

#### Phase 4: PPTX Export
- Convert HTML to PPTX using enhanced converter
- Preserve all text as editable (not images)
- Convert charts to PowerPoint native charts where possible
- Maintain exact visual fidelity

## Implementation Steps

### Step 1: Create Slide Generation MCP Server

```typescript
// mcp-slide-generator/src/server.ts
// Tools:
// - generate_slide_from_context
// - enhance_slide_design
// - organize_presentation
// Uses GPT-4/Claude for intelligent content structuring
```

### Step 2: Enhance Chat UI

```typescript
// Add to chat-bot.tsx
// - Split view: chat on left, slides on right
// - Real-time WebSocket connection for updates
// - Slide thumbnail navigation
```

### Step 3: Create Slide Components

```typescript
// components/slides/
// - SlidePreview.tsx
// - SlideEditor.tsx
// - SlideNavigator.tsx
// - ExportControls.tsx
```

### Step 4: Integrate AI Agent

```typescript
// ai/agents/slide-generator.ts
// - Monitors chat context
// - Identifies slide opportunities
// - Generates HTML with proper structure
// - Handles iterative improvements
```

### Step 5: Enhanced HTML to PPTX Pipeline

- Leverage existing converters
- Add Chart.js to PowerPoint chart conversion
- Improve layout preservation
- Ensure text remains editable

## Technical Implementation Details

### 1. Real-time Slide Generation Hook

```typescript
useSlideGeneration({
  chatMessages,
  onSlideGenerated: (slide) => {
    // Add to slide deck
    // Update preview
  },
  autoGenerate: true
});
```

### 2. Slide Templates

- Title slides with branding
- Data visualization slides
- Comparison tables
- Key metrics dashboards
- Summary/conclusion slides

### 3. AI Prompting Strategy

- Analyze chat context for data points
- Generate semantic HTML structure
- Apply professional styling
- Ensure accessibility

### 4. Export Pipeline

```typescript
exportToPPTX({
  slides: generatedSlides,
  preserveEditability: true,
  convertCharts: true,
  template: 'professional'
});
```

## Benefits

1. **Real-time Generation**: Slides appear as you chat
2. **Context-Aware**: AI understands conversation flow
3. **Beautiful Output**: Professional designs with Tailwind
4. **Exact Export**: PPTX matches HTML preview perfectly
5. **Editable Results**: All text/data remains editable in PowerPoint

## Timeline

- **Week 1**: MCP server setup and basic slide generation
- **Week 2**: Chat UI integration and real-time updates
- **Week 3**: Enhanced HTML templates and styling
- **Week 4**: PPTX export optimization and testing

## Conclusion

This approach leverages your existing infrastructure while adding powerful slide generation capabilities that match or exceed Genspark.ai's functionality. 