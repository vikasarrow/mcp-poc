# PptxGenJS: Shapes API

## Usage

Shapes are added using `slide.addShape()` or by adding text *within* a shape using `slide.addText()` with the `shape` option.

```typescript
// Shapes without text
slide.addShape(pptx.ShapeType.rect, {
  x: 0.5, y: 0.5, w: 2, h: 1,
  fill: { color: "FF0000" }
});

slide.addShape(pptx.ShapeType.ellipse, {
  x: 3.0, y: 0.5, w: 3, h: 1.5,
  fill: { type: "solid", color: "0088CC" },
});

slide.addShape(pptx.ShapeType.line, {
  x: 0.5, y: 2.5, w: 5, h: 0, // w defines line length for horizontal lines
  line: { color: "00FF00", width: 3 }
});

// Shapes with text (using slide.addText and the `shape` option)
slide.addText("Text in a Rect", {
  shape: pptx.ShapeType.rect,
  x: 0.5, y: 3.0, w: 3, h: 1,
  align: 'center',
  valign: 'middle',
  fill: { color: "FFFFAA" }, // Light yellow fill
  line: { color: 'FF0000', width: 1 }, // Red border
});

slide.addText("Text in an Ellipse", {
  shape: pptx.ShapeType.ellipse,
  x: 4.0, y: 3.0, w: 3, h: 1.5,
  align: 'center',
  valign: 'middle',
  fontSize: 18,
  color: 'FFFFFF',
  fill: { color: "0088CC" }, // Blue fill, white text
});

// Note: Adding text to a line shape itself is not possible.
// Use addText separately if text near a line is needed.
```

## Properties

### Position/Size Props (`PositionProps`)

(Same as Text PositionProps - defines the bounding box of the shape)

*   `x`: Horizontal position (inches, Number or Percentage string).
*   `y`: Vertical position (inches, Number or Percentage string).
*   `w`: Width (inches, Number or Percentage string).
*   `h`: Height (inches, Number or Percentage string).

### Shape Props (`ShapeProps`)

*   `align`: Horizontal alignment of *text* within the shape (`'left'`, `'center'`, `'right'`). Default: `'left'`.
*   `fill`: Object. Shape background fill options. See `ShapeFillProps`.
*   `flipH`: Boolean. Flip shape horizontally. Default: `false`.
*   `flipV`: Boolean. Flip shape vertically. Default: `false`.
*   `hyperlink`: Object. Add hyperlink *to the shape*. See `HyperlinkProps`.
*   `line`: Object. Shape outline/border options. See `ShapeLineProps`.
*   `rectRadius`: Number. Corner radius for `ShapeType.ROUNDED_RECTANGLE` (0 to 0.5). Default: `0`.
*   `rotate`: Number. Rotation angle (0-360). Default: `0`.
*   `shadow`: Object. Shape shadow effect options. See `ShadowProps`.
*   `shapeName`: String. Optional internal name for the shape (useful for identification).
*   `valign`: Vertical alignment of *text* within the shape (`'top'`, `'middle'`, `'bottom'`). Default: `'top'`.

**(Refer to PptxGenJS Type Definitions (`index.d.ts`) for `ShapeFillProps`, `HyperlinkProps`, `ShapeLineProps`, `ShadowProps` details)**
