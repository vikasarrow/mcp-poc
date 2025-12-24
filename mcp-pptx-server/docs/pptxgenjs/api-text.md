# PptxGenJS: Text API

## Usage

```typescript
slide.addText([{ text: "TEXT", options: { OPTIONS } }]);

// Or pass an array for word-level formatting
slide.addText([
  { text: 'First part', options: { color: 'FF0000' } },
  { text: ' Second part', options: { bold: true } }
], { x: 1, y: 1 });
```

## Properties

### Position/Size Props (`PositionProps`)

*   `x`: Horizontal position (inches, Number or Percentage string, e.g., `1.0` or `'50%'`).
*   `y`: Vertical position (inches, Number or Percentage string, e.g., `1.0` or `'50%'`).
*   `w`: Width (inches, Number or Percentage string, e.g., `6.0` or `'90%'`).
*   `h`: Height (inches, Number or Percentage string, e.g., `0.75` or `'10%'`).

### Base Properties (`TextPropsOptions`)

*   `align`: Horizontal alignment (`'left'`, `'center'`, `'right'`, `'justify'`). Default: `'left'`.
*   `autoFit`: Boolean. Whether text should be automatically sized to fit the shape. Can conflict with `fontSize`.
*   `baseline`: Number. Text baseline percentage (e.g., `0` for normal, `-25` for subscript). Default: `0`.
*   `bold`: Boolean. Default: `false`.
*   `breakLine`: Boolean. Force a line break *before* this text object (used in text arrays). Default: `false`.
*   `bullet`: Boolean or Object. `true` for default bullet, or object for options (`{type:'number'}`, `{code:'2605'}` (star), `{style:'romanLcPeriod'}`). Default: `false`.
*   `charSpacing`: Number. Character spacing in points. Default: `0`.
*   `color`: String. Text color (e.g., `'FF0000'`, `pptx.SchemeColor.text1`). Default: `SchemeColor.text1` or `theme default`.
*   `fill`: Object. Text box background fill options. See `ShapeFillProps`.
*   `fit`: String. How text should fit the bounding box (`'none'`, `'shrink'`, `'resize'`). Default: `'none'`. `shrink` reduces font size, `resize` expands box height.
*   `fontFace`: String. Font name (e.g., `'Arial'`). Default: Theme default.
*   `fontSize`: Number. Font size in points. Default: `12` or `18`.
*   `glow`: Object. Glow effect options (`{ size: number, opacity: number(0-1), color: string }`).
*   `highlight`: String. Text highlight color (hex `RRGGBB`).
*   `hyperlink`: Object. Add hyperlink (`{ url: '...' }`, `{ slide: number }`, `{ tooltip: '...' }`).
*   `indentLevel`: Number. Indentation level for bullets/paragraphs (0-5). Default: `0`.
*   `inset`: Number. Text box inset/internal margin in inches. Default: `0.1`.
*   `isTextBox`: Boolean. Treat shape as a standard textbox (affects margins/padding). Default: `false`.
*   `italic`: Boolean. Default: `false`.
*   `lang`: String. Text language code (e.g., `'en-US'`, `'zh-TW'`). For proofing/editing.
*   `line`: Object. Text box border/outline options. See `ShapeLineProps`.
*   `lineSpacing`: Number. Line spacing in points. (e.g., `24`).
*   `lineSpacingMultiple`: Number. Multiple of normal line spacing (e.g., `1.5` for 1.5x). Overrides `lineSpacing`.
*   `margin`: Number or Array. Text box external margins (inches). (Number for all, `[top, right, bottom, left]`). Default: `0.1`.
*   `outline`: Object. Text outline effect (`{ size: number, color: string }`).
*   `paraSpaceAfter`: Number. Space after paragraph in points.
*   `paraSpaceBefore`: Number. Space before paragraph in points.
*   `rectRadius`: Number. Corner radius for rounded rectangle shape (used with `shape: pres.ShapeType.ROUNDED_RECTANGLE`).
*   `rotate`: Number. Rotation angle (0-360). Default: `0`.
*   `rtlMode`: Boolean. Right-to-left text mode. Default: `false`.
*   `shadow`: Object. Shadow effect options. See `ShadowProps` below.
*   `shape`: `ShapeType`. Renders text inside a specified shape instead of a standard rectangle.
*   `softBreakBefore`: Boolean. Insert a soft line break (shift-enter) before this text. Default: `false`.
*   `strike`: String or Boolean. Strikethrough (`'sngStrike'`, `'dblStrike'`, `true` for single). Default: `false`.
*   `subscript`: Boolean. Default: `false`.
*   `superscript`: Boolean. Default: `false`.
*   `transparency`: Number. Text transparency percentage (0-100). Default: `0`.
*   `underline`: Boolean or Object. `true` for default underline, or object for style options. See `TextUnderlineProps`.
*   `valign`: Vertical alignment (`'top'`, `'middle'`, `'bottom'`). Default: `'top'`.
*   `vert`: Vertical text layout options (`'horz'`, `'vert'`, `'vert270'`, `'wordArtVert'`, etc.). Default: `'horz'`.
*   `wrap`: Boolean. Text wrap within text box. Default: `true` (`false` means text can overflow).

### Shadow Properties (`ShadowProps`)

*   `type`: String. Shadow type (`'outer'`, `'inner'`, `'none'`). Required.
*   `angle`: Number. Shadow angle in degrees (0-359). Default: `45`.
*   `blur`: Number. Shadow blur radius in points. Default: `5`.
*   `color`: String. Shadow color (hex `RRGGBB`, e.g. `'000000'`). Default: `'000000'`.
*   `offset`: Number. Shadow distance from text in points. Default: `5`.
*   `opacity`: Number. Shadow opacity (0-1, e.g., `0.5` for 50%). Default: `0.5`.

## Examples

```javascript
var pptx = new PptxGenJS();
var slide = pptx.addSlide();

// EX: Basic formatting
slide.addText("Hello", { x: 0.5, y: 0.7, w: 3, color: "0000FF", fontSize: 64 });
slide.addText("World!", { x: 2.7, y: 1.0, w: 5, color: "DDDD00", fontSize: 90 });

// EX: More formatting options
slide.addText("Arial, 32pt, green, bold, underline, margin 0.5", {
    x: 0.5,
    y: 2.0, // Adjusted y to avoid overlap
    w: "90%",
    margin: 0.5,
    fontFace: "Arial",
    fontSize: 32,
    color: "00CC00",
    bold: true,
    underline: true,
    isTextBox: true, // Use for standard textbox padding/margins
});

// EX: Multiline Text / Line Breaks - use "\n"
slide.addText("Line 1\nLine 2\nLine 3", { x: 0.5, y: 3.0, w: 5, h: 1, color: "AA0000", fontSize: 36 });

// EX: Format individual words/lines using array
slide.addText([
        { text: "word-level", options: { fontSize: 36, color: "99ABCC", align: "right", breakLine: true } },
        { text: "formatting", options: { fontSize: 48, color: "FFFF00", align: "center" } },
    ],
    { x: 0.5, y: 4.1, w: 8.5, h: 2.0, fill: { color: "F1F1F1" } }
);

// EX: Bullets
slide.addText("Regular, black circle bullet", { x: 0.5, y: 6.2, w: "40%", h: 0.5, bullet: true });

// Use \n for multiple bullet lines
slide.addText("Line 1\nLine 2\nLine 3", { x: 5.0, y: 6.2, w: "40%", h: 1, fill: { color: "F2F2F2" }, bullet: { type: "number" } });

// Bullets per-line in array
slide.addText([
        { text: "I have a star bullet", options: { bullet: { code: "2605" }, color: "CC0000" } },
        { text: "I have a triangle bullet", options: { bullet: { code: "25BA" }, color: "00CD00", breakLine: true } }, // breakLine adds space
        { text: "no bullets on this line", options: { fontSize: 12, breakLine: true } },
        { text: "I have a normal bullet", options: { bullet: true, color: "0000AB" } },
    ],
    { x: 0.5, y: 7.5, w: "40%", h: 1.4, color: "ABABAB" }
);

// EX: Paragraph Spacing
slide.addText("Paragraph spacing - before:12pt / after:24pt", {
    x: 5.0, y: 7.5, w: 4, h: 1,
    fill: { color: "F1F1F1" },
    paraSpaceBefore: 12,
    paraSpaceAfter: 24,
});

// Add another slide for more examples
slide = pptx.addSlide();

// EX: Hyperlink: Web
slide.addText(
    [{ text: "PptxGenJS Project", options: { hyperlink: { url: "https://github.com/gitbrent/pptxgenjs", tooltip: "Visit Homepage" } } }],
    { x: 1.0, y: 1.0, w: 5, h: 0.5 }
);

// EX: Hyperlink: Slide in Presentation
slide.addText(
    [{ text: "Slide #1", options: { hyperlink: { slide: 1, tooltip: "Go back to Slide 1" } } }], // Slide numbers are 1-based
    { x: 1.0, y: 2.0, w: 5, h: 0.5 }
);

// EX: Drop/Outer Shadow
slide.addText("Outer Shadow Text", {
    x: 0.5,
    y: 3.0,
    fontSize: 36,
    color: "0088CC",
    shadow: { type: "outer", color: "696969", blur: 3, offset: 10, angle: 45, opacity: 0.6 },
});

// EX: Text Outline
slide.addText("Text Outline Example", {
    x: 0.5,
    y: 4.0,
    fontSize: 36,
    color: "FFFFFF", // White text
    outline: { size: 1.5, color: "0088CC" }, // Blue outline
});

// EX: Text in a Shape
slide.addText('Text in an Ellipse', {
    shape: pptx.ShapeType.ellipse,
    align: 'center',
    valign: 'middle',
    x: 0.5, y: 5.0, w: 3.0, h: 1.5,
    fontSize: 18,
    fill: { color: 'D1E1F1' }
});

// pptx.writeFile({ fileName: "Demo-Text.pptx" }); // Save command
```
