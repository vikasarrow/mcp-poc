# PptxGenJS: Shapes and Schemes

## PowerPoint Shape Types (`ShapeType`)

The library provides over 180 built-in PowerPoint shapes accessible via the `pptx.ShapeType` enum (e.g., `pptx.ShapeType.rect`, `pptx.ShapeType.star`, `pptx.ShapeType.arrowRight`).

*   These constants are used when calling `slide.addShape(shapeType, options)` or when specifying the `shape` property within `slide.addText(text, options)`.
*   Refer to the PptxGenJS TypeScript definitions (`index.d.ts`) or the official documentation for the complete list of available shapes.

```typescript
// Example Usage:
slide.addShape(pptx.ShapeType.pentagon, { x:1, y:1, w:2, h:1, fill:{ color:'00AAFF' } });

slide.addText('Text in a Star', {
  shape: pptx.ShapeType.star,
  x:4, y:1, w:3, h:1.5,
  align: 'center', valign: 'middle',
  fill: { color: 'FFFF00' }
});
```

## PowerPoint Scheme Colors (`SchemeColor`)

Scheme colors are theme-based color variables (like CSS variables). Using them ensures design consistency and allows presentation colors to adapt if the overall theme is changed.

*   Accessible via the `pptx.SchemeColor` enum (e.g., `pptx.SchemeColor.text1`, `pptx.SchemeColor.background1`, `pptx.SchemeColor.accent1`).
*   Use these enum values directly as the value for any color property (e.g., `color`, `fill.color`, `line.color`).
*   Refer to the `index.d.ts` file or official documentation for the full list of available scheme colors.

```typescript
// Example Usage:
slide.addText("Uses theme's primary text color", {
  x: 1, y: 3, w: 5, h: 0.5,
  color: pptx.SchemeColor.text1 // Use the 'text1' scheme color
});

slide.addShape(pptx.ShapeType.rect, {
  x: 1, y: 4, w: 5, h: 1,
  fill: { color: pptx.SchemeColor.accent1 } // Use the 'accent1' scheme color for fill
});
```

### Common Scheme Colors:

*   `text1`, `text2`: Primary and secondary text colors.
*   `background1`, `background2`: Primary and secondary background colors.
*   `accent1` - `accent6`: Theme accent colors.

See the [Shapes Demo](https://gitbrent.github.io/PptxGenJS/demo/) on the PptxGenJS website for a visual demonstration.
