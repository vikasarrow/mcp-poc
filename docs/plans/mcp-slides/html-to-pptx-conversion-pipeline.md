# Comprehensive HTML to PPTX Conversion Pipeline Plan

## Executive Summary

After extensive research, I've found that perfect HTML-to-PPTX conversion with Tailwind CSS and Chart.js while maintaining text editability is extremely challenging. No single library can achieve this. We need a hybrid approach combining multiple technologies.

## The Core Challenge

- **PowerPoint**: Uses absolute positioning, shapes, and native objects
- **HTML/CSS**: Uses flow layout, complex styling, and web technologies
- **Genspark.ai**: Likely uses proprietary server-side rendering and conversion

## Proposed Solution: Multi-Layer Conversion Pipeline

### Architecture Overview

```
HTML Generation → Layout Analysis → Element Extraction → PPTX Reconstruction
     ↓                   ↓                   ↓                    ↓
  Tailwind CSS      Puppeteer/JSDOM    Position Mapping     PptxGenJS
  Chart.js          html2canvas         Text Extraction      Native Objects
```

## Phase 1: Smart HTML Template System

### 1. Constrained HTML Templates

- Create slide templates with predictable structure
- Use CSS Grid with fixed dimensions (1920x1080)
- Implement "conversion-friendly" Tailwind classes
- Add data attributes for conversion hints

### 2. Template Components

```html
<div class="slide" data-pptx-layout="title-content">
  <div data-pptx-element="title" class="text-4xl font-bold">
    Title Text
  </div>
  <div data-pptx-element="content" class="grid grid-cols-2">
    <!-- Content -->
  </div>
</div>
```

## Phase 2: Dual Rendering Pipeline

### 1. Visual Capture Layer (for positioning)

- Use Puppeteer to render HTML at 1920x1080
- Capture element bounding boxes
- Extract computed styles
- Generate visual reference

### 2. Semantic Extraction Layer (for content)

- Parse HTML with JSDOM
- Extract text content with formatting
- Identify element types and relationships
- Preserve data structure

## Phase 3: Intelligent Conversion Engine

### 1. Layout Analyzer

```typescript
class LayoutAnalyzer {
  async analyze(html) {
    // Render with Puppeteer
    const page = await browser.newPage();
    await page.setContent(html);

    // Extract positions
    const elements = await page.evaluate(() => {
      return [...document.querySelectorAll('[data-pptx-element]')]
        .map(el => ({
          type: el.dataset.pptxElement,
          bounds: el.getBoundingClientRect(),
          text: el.innerText,
          styles: window.getComputedStyle(el)
        }));
    });

    return this.mapToSlideCoordinates(elements);
  }
}
```

### 2. Chart Converter

- Detect Chart.js instances
- Extract data and configuration
- Convert to PptxGenJS native charts
- Fallback: High-res image with data table

### 3. Table Converter

- Parse HTML tables properly
- Map Tailwind table styles to PowerPoint
- Preserve cell formatting

## Phase 4: PPTX Assembly

### 1. Element Reconstruction

```typescript
class PptxBuilder {
  addTextElement(element, position) {
    slide.addText(element.text, {
      x: position.x / 192, // Convert pixels to inches
      y: position.y / 108,
      w: position.width / 192,
      h: position.height / 108,
      fontSize: this.extractFontSize(element.styles),
      fontFace: this.mapFont(element.styles.fontFamily),
      color: this.rgbToHex(element.styles.color),
      bold: element.styles.fontWeight > 400,
      align: this.mapAlignment(element.styles.textAlign)
    });
  }
}
```

### 2. Background Handling

- Generate slide background from CSS
- Support gradients via shape fills
- Add decorative elements as shapes

## Phase 5: Persistence & State Management

### 1. Deck Management System

```typescript
interface SlideDeck {
  id: string;
  userId: string;
  threadId: string;
  slides: Slide[];
  metadata: DeckMetadata;
  createdAt: Date;
  updatedAt: Date;
}
```

### 2. Real-time Updates

- Store HTML and PPTX data in database
- Track slide modifications
- Support collaborative editing
- Version control for decks

## Phase 6: MCP Integration

### 1. Slide Generation MCP Server

**Tools:**
- `generate_slide`: Create new slide from prompt
- `update_slide`: Modify existing slide
- `reorder_slides`: Change slide sequence
- `export_deck`: Generate final PPTX

### 2. AI Agent for Content Analysis

- Monitor chat for data insights
- Suggest slide creation
- Auto-generate visualizations
- Improve slide content

## Implementation Strategy

### Step 1: Proof of Concept (Week 1)

- Build basic HTML template system
- Implement simple text/table conversion
- Test Puppeteer positioning extraction

### Step 2: Core Pipeline (Week 2)

- Develop layout analyzer
- Create element mapping system
- Build basic PPTX assembly

### Step 3: Advanced Features (Week 3)

- Chart.js conversion
- Complex layout support
- Style preservation

### Step 4: Integration (Week 4)

- MCP server development
- Chat UI integration
- Database persistence

## Key Technologies

1. **HTML Generation**: Tailwind CSS, Chart.js
2. **Rendering**: Puppeteer, html2canvas
3. **Parsing**: JSDOM, custom analyzers
4. **PPTX Creation**: PptxGenJS
5. **Storage**: SQLite/PostgreSQL with Drizzle
6. **Real-time**: WebSockets for live updates

## Expected Limitations

1. **Perfect Fidelity**: ~85-90% visual accuracy
2. **Complex Animations**: Not supported
3. **Advanced CSS**: Some effects won't translate
4. **Performance**: 2-5 seconds per slide

## Alternative Approach (if needed)

If perfect conversion proves impossible:

1. Generate beautiful HTML previews
2. Use hybrid approach:
   - Editable text elements via PptxGenJS
   - Complex visuals as high-res images
   - Provide source data in speaker notes

## Success Metrics

- Text remains 100% editable
- Layout accuracy > 85%
- Charts convert to native PowerPoint charts
- Tables preserve formatting
- Export time < 30 seconds for 10 slides

## Conclusion

This pipeline balances technical feasibility with user expectations, providing a robust solution for converting beautiful HTML slides to editable PPTX files. 