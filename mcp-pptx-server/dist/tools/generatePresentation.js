"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePresentation = generatePresentation;
const pptxgenjs_1 = __importDefault(require("pptxgenjs"));
// Main function to generate the presentation
function generatePresentation(input) {
    return __awaiter(this, void 0, void 0, function* () {
        const pptx = new pptxgenjs_1.default();
        try {
            // Process global options if any (e.g., layout, author) - Add later
            // pptx.layout = 'LAYOUT_WIDE'; // Example
            // Loop through the slides defined in the input
            for (const slideData of input.slides) {
                const slide = pptx.addSlide();
                // Add optional title common to many slides
                if (slideData.data.title) {
                    slide.addText(slideData.data.title, { x: 0.5, y: 0.25, w: '90%', h: 0.5, fontSize: 24, bold: true, align: 'center' });
                    // Adjust title position/styling as needed
                }
                // Call specific function based on slideType
                switch (slideData.slideType) {
                    case 'TITLE_SLIDE':
                        addTitleSlideContent(slide, slideData.data);
                        break;
                    case 'TEXT_SLIDE':
                        addTextSlideContent(slide, slideData.data);
                        break;
                    case 'TABLE_SLIDE':
                        addTableSlideContent(slide, slideData.data);
                        break;
                    case 'CHART_BAR':
                    case 'CHART_LINE':
                    case 'CHART_PIE':
                    case 'CHART_AREA':
                        addChartSlideContent(slide, slideData.slideType, slideData.data);
                        break;
                    // Add cases for other slide types here
                    default:
                        console.warn(`Unsupported slide type: ${slideData.slideType}`);
                        // Optionally add a placeholder text to the slide
                        slide.addText(`Unsupported slide type: ${slideData.slideType}`, { x: 0.5, y: 0.5, w: 5, h: 0.5 });
                }
            }
            // Generate the presentation content as Base64
            const base64Content = (yield pptx.write({ outputType: 'base64' }));
            return {
                status: 'success',
                message: 'Presentation generated successfully.',
                fileContentBase64: base64Content,
            };
        }
        catch (error) {
            console.error("Error generating presentation:", error);
            return {
                status: 'error',
                message: `Failed to generate presentation: ${error.message || 'Unknown error'}`,
            };
        }
    });
}
// --- Helper functions for specific slide types ---
function addTitleSlideContent(slide, data) {
    // Main title is often handled globally or positioned differently
    // Re-add title here if specific positioning is needed for title slide type
    // slide.addText(data.title, { x: 0.5, y: 2.0, w: '90%', h: 1.0, fontSize: 32, bold: true, align: 'center' });
    if (data.subtitle) {
        slide.addText(data.subtitle, { x: 0.5, y: 3.0, w: '90%', h: 0.75, fontSize: 18, align: 'center' });
    }
    // Add image logic later if needed
}
function addTextSlideContent(slide, data) {
    // Assuming title is added by the main loop, just add content
    slide.addText(data.content, { x: 0.5, y: 1.0, w: '90%', h: '80%', fontSize: 12 }); // Adjust position/size
}
function addTableSlideContent(slide, data) {
    var _a, _b, _c, _d, _e, _f;
    // `data.headers` provides the first row implicitly in pptxgenjs `addTable`
    // We need to format `data.rows` to match pptxgenjs expectations if necessary
    const rawRows = [data.headers, ...data.rows]; // Combine headers and rows
    // Map raw cell data to PptxGenJS.TableCell objects
    const tableRowsFormatted = rawRows.map(row => row.map(cellValue => {
        // Ensure the text property is always a string
        const text = typeof cellValue === 'string' ? cellValue : cellValue.toString();
        return { text };
    }));
    const tableOptions = Object.assign({ x: (_b = (_a = data.options) === null || _a === void 0 ? void 0 : _a.x) !== null && _b !== void 0 ? _b : 0.5, y: (_d = (_c = data.options) === null || _c === void 0 ? void 0 : _c.y) !== null && _d !== void 0 ? _d : (data.title ? 1.0 : 0.5), w: (_f = (_e = data.options) === null || _e === void 0 ? void 0 : _e.w) !== null && _f !== void 0 ? _f : '90%' }, data.options // Pass through any other options
    );
    // Refinement: pptxgenjs expects rows as array of objects or array of arrays. Ours is array of arrays.
    // It's often better to structure as [{header1: val, header2: val}, ...]
    // For now, this simpler structure works with basic addTable
    slide.addTable(tableRowsFormatted, tableOptions);
}
function addChartSlideContent(slide, type, data) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    let chartType;
    switch (type) {
        case 'CHART_BAR':
            chartType = pptxgenjs_1.default.ChartType.bar;
            break;
        case 'CHART_LINE':
            chartType = pptxgenjs_1.default.ChartType.line;
            break;
        case 'CHART_PIE':
            chartType = pptxgenjs_1.default.ChartType.pie;
            break;
        case 'CHART_AREA':
            chartType = pptxgenjs_1.default.ChartType.area;
            break;
        // Add other chart types
        default:
            console.error(`Invalid chart type passed to addChartSlideContent: ${type}`);
            return; // Or throw error
    }
    // Structure data for pptxgenjs: [{ name: 'Series1', labels: [...], values: [...] }, ...]
    const chartDataForPptx = data.datasets.map(ds => ({
        name: ds.name,
        labels: data.labels, // Labels are typically shared across datasets for most chart types
        values: ds.values,
    }));
    const chartOptions = Object.assign({ x: (_b = (_a = data.options) === null || _a === void 0 ? void 0 : _a.x) !== null && _b !== void 0 ? _b : 0.5, y: (_d = (_c = data.options) === null || _c === void 0 ? void 0 : _c.y) !== null && _d !== void 0 ? _d : (data.title ? 1.0 : 0.5), w: (_f = (_e = data.options) === null || _e === void 0 ? void 0 : _e.w) !== null && _f !== void 0 ? _f : '90%', h: (_h = (_g = data.options) === null || _g === void 0 ? void 0 : _g.h) !== null && _h !== void 0 ? _h : '80%' }, data.options // Pass through any other options
    );
    slide.addChart(chartType, chartDataForPptx, chartOptions);
}
