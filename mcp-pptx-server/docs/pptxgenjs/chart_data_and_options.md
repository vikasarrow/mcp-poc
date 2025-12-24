# PptxGenJS Chart Data and Options

This document summarizes the core concepts for defining chart data and options in PptxGenJS, focusing on how to create native, editable charts.

## 1. Core Chart Types

PptxGenJS supports a variety of chart types, defined in the `pptx.ChartType` enum. Common types include:

- `pptx.ChartType.bar` (for bar and column charts)
- `pptx.ChartType.line`
- `pptx.ChartType.pie`
- `pptx.ChartType.doughnut`
- `pptx.ChartType.area`
- `pptx.ChartType.scatter`
- `pptx.ChartType.bubble`
- `pptx.ChartType.radar`

3D variants like `pptx.ChartType.bar3d` are also available.

## 2. Chart Data Structure (Common Types)

The primary way to provide data for most charts is an array of series objects. Each series object typically has the following structure:

```javascript
{
  name: "Series Name", // (String) Name of the data series (e.g., for legend)
  labels: ["Category1", "Category2", "Category3"], // (Array<String>) Labels for the categories
  values: [10, 20, 30] // (Array<Number>) Numerical values for each category
}
```

**Example (Bar Chart with 2 series):**

```javascript
let dataBarChart = [
  {
    name: "Actual",
    labels: ["Jan", "Feb", "Mar"],
    values: [150, 180, 210]
  },
  {
    name: "Target",
    labels: ["Jan", "Feb", "Mar"],
    values: [140, 200, 200]
  }
];
```

**Notes:**
- For **Pie/Doughnut charts**, often only a single series is provided. The `labels` array directly corresponds to the pie slices, and `values` to their magnitudes.
- The number of elements in `labels` and `values` must match within each series.

## 3. Chart Options (IChartOpts)

Chart behavior and appearance are controlled by a comprehensive options object passed as the third argument to `slide.addChart(type, data, options)`. Below are some of the most commonly used categories and properties.

### 3.1. Position and Size (PositionProps)

These define where the chart is placed on the slide and its dimensions.

- `x`: (number | string) X-coordinate (inches or e.g., '50%'). Default: `1.0`.
- `y`: (number | string) Y-coordinate (inches or e.g., '50%'). Default: `1.0`.
- `w`: (number | string) Width (inches or e.g., '90%'). Default: `'50%'`.
- `h`: (number | string) Height (inches or e.g., '50%'). Default: `'50%'`.

**Example:**
`{ x: 0.5, y: 0.5, w: '90%', h: '90%' }`

### 3.2. General Appearance

- `chartColors`: (Array<String>) Array of hex color codes for data series (e.g., `['FF0000', '00FF00']`).
- `chartColorsOpacity`: (number) Opacity for chart colors (0-100). Default: `100`.
- `showLegend`: (boolean) Show or hide the chart legend. Default: `false`.
- `legendPos`: (string) Legend position ('r', 'l', 't', 'b', 'tr'). Default: `'r'`.
- `legendColor`: (string) Color of legend text.
- `legendFontSize`: (number) Font size for legend text.
- `legendFontFace`: (string) Font face for legend text.
- `showTitle`: (boolean) Show or hide the chart title. Default: `false`.
- `title`: (string) Text for the chart title.
- `titleColor`: (string) Color of the title text.
- `titleFontSize`: (number) Font size for the title.
- `titleFontFace`: (string) Font face for the title.
- `plotArea`: (object) Options for the plot area (background of the chart itself).
  - `fill`: (object) `{ color: 'hex_color' }`
  - `border`: (object) `{ pt: point_size, color: 'hex_color' }`
- `chartArea`: (object) Options for the entire chart object area (includes title, legend).
  - `fill`: (object) `{ color: 'hex_color' }`
  - `border`: (object) `{ pt: point_size, color: 'hex_color' }`

### 3.3. Axis Properties (Category Axis - `catAxis...`, Value Axis - `valAxis...`)

- `showCatAxisTitle`: (boolean) Show category axis title.
- `catAxisTitle`: (string) Category axis title text.
- `catAxisLabelColor`: (string) Color for category axis labels.
- `catAxisLabelFontSize`: (number) Font size for category axis labels.
- `catAxisLabelRotate`: (number) Rotation angle for category axis labels.
- `catGridLine`: (object | 'none') Options for category axis gridlines (e.g., `{ style: 'dash', color: 'CCCCCC', size: 1 }`). Use `'none'` to hide.
- `catAxisHidden`: (boolean) Hide the category axis line and labels. Default: `false`.

- `showValAxisTitle`: (boolean) Show value axis title.
- `valAxisTitle`: (string) Value axis title text.
- `valAxisLabelColor`: (string) Color for value axis labels.
- `valAxisLabelFormatCode`: (string) Number formatting code (e.g., `'#,##0.00'`, `'0%'`). See Microsoft Number Format Codes.
- `valGridLine`: (object | 'none') Options for value axis gridlines.
- `valAxisHidden`: (boolean) Hide the value axis line and labels. Default: `false`.
- `valAxisMinVal`: (number) Minimum value for the value axis.
- `valAxisMaxVal`: (number) Maximum value for the value axis.
- `valAxisMajorUnit`: (number) Major unit step for the value axis.

### 3.4. Data Label Properties (for labels on data points/series)

- `showValue`: (boolean) Show the numerical value as a data label. Default: `false`.
- `showPercent`: (boolean) Show percentage as a data label (for Pie/Doughnut). Default: `false`.
- `showLabel`: (boolean) Show category name as a data label (for Pie/Doughnut). Default: `false`.
- `dataLabelColor`: (string) Color for data labels.
- `dataLabelFontSize`: (number) Font size for data labels.
- `dataLabelPosition`: (string) Position of data labels (e.g., `'outEnd'`, `'inEnd'`, `'ctr'`).
- `dataLabelFormatCode`: (string) Number formatting for data labels.

### 3.5. Bar/Column Chart Specific

- `barDir`: (string) Direction of bars: `'col'` (default, vertical columns) or `'bar'` (horizontal bars).
- `barGrouping`: (string) How multiple series are grouped: `'clustered'` (default), `'stacked'`, or `'percentStacked'`.
- `barGapWidthPct`: (number) Percentage of space between bars/clusters. Default: `150` (meaning 150% of bar width).
- `barOverlapPct`: (number) Percentage of overlap for bars in a clustered group. Default: `0`.

## 4. Ensuring Native (Editable) Charts

Generally, if the chart data (array of series objects) and options are provided in the correct format as expected by PptxGenJS, the resulting chart in the PowerPoint file should be a native, editable Office chart object.

**Common reasons for charts rendering as images (or incorrectly):**

1.  **Incorrect Data Structure:** The `data` array or the objects within it do not conform to the expected structure (e.g., missing `name`, `labels`, or `values`, or these properties are not of the correct type).
2.  **Critically Invalid Options:** An option value is so incorrect that PptxGenJS or PowerPoint cannot interpret it for a native chart (e.g., an unrecognized `barDir` value, or malformed color strings).
3.  **Incompatible Chart Type and Data/Options:** Certain options only apply to specific chart types. Using an option that is fundamentally incompatible with the chosen chart type might lead to issues.
4.  **Extremely Complex or Unsupported Features:** While PptxGenJS is very capable, attempting highly esoteric Office chart features not explicitly supported might have unpredictable results.

**Troubleshooting Steps:**

1.  **Validate Data:** Double-check that the `data` array and each series object within it are correctly structured with `name` (string), `labels` (array of strings), and `values` (array of numbers).
2.  **Simplify Options:** Start with minimal chart options (e.g., just `x, y, w, h`, and `chartColors`). If this works, gradually add back other options to identify which one might be causing the issue.
3.  **Refer to Demos:** The official `PptxGenJS` demos (like `demo_chart.mjs`) are excellent resources for seeing correct data and option structures for various chart types.
4.  **Check Console for PptxGenJS Errors/Warnings:** Although not always present, PptxGenJS might sometimes provide feedback in the console if it encounters issues.

By adhering to the documented data formats and option structures, you should consistently be able to generate native charts.
