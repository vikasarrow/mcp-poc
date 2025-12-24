import PptxGenJS from 'pptxgenjs';
import {
	GenerateReportInput,
	GenerateReportOutput,
	Slide,
	SlideType,
	ChartData,
	TableSlideData,
	TextSlideData,
	TitleSlideData
} from '../types'; // Import our defined types

// Main function to generate the presentation
export async function generatePresentation(input: GenerateReportInput): Promise<GenerateReportOutput> {
	const pptx = new PptxGenJS();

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
					console.warn(`Unsupported slide type: ${(slideData as any).slideType}`);
					// Optionally add a placeholder text to the slide
					slide.addText(`Unsupported slide type: ${(slideData as any).slideType}`, { x: 0.5, y: 0.5, w: 5, h: 0.5 });
			}
		}

		// Generate the presentation content as Base64
		const base64Content = (await pptx.write({ outputType: 'base64' })) as string;

		return {
			status: 'success',
			message: 'Presentation generated successfully.',
			fileContentBase64: base64Content,
		};

	} catch (error: any) {
		console.error("Error generating presentation:", error);
		return {
			status: 'error',
			message: `Failed to generate presentation: ${error.message || 'Unknown error'}`,
		};
	}
}

// --- Helper functions for specific slide types ---

function addTitleSlideContent(slide: PptxGenJS.Slide, data: TitleSlideData): void {
	// Main title is often handled globally or positioned differently
	// Re-add title here if specific positioning is needed for title slide type
	// slide.addText(data.title, { x: 0.5, y: 2.0, w: '90%', h: 1.0, fontSize: 32, bold: true, align: 'center' });
	if (data.subtitle) {
		slide.addText(data.subtitle, { x: 0.5, y: 3.0, w: '90%', h: 0.75, fontSize: 18, align: 'center' });
	}
	// Add image logic later if needed
}

function addTextSlideContent(slide: PptxGenJS.Slide, data: TextSlideData): void {
	// Assuming title is added by the main loop, just add content
	slide.addText(data.content, { x: 0.5, y: 1.0, w: '90%', h: '80%', fontSize: 12 }); // Adjust position/size
}

function addTableSlideContent(slide: PptxGenJS.Slide, data: TableSlideData): void {
	// `data.headers` provides the first row implicitly in pptxgenjs `addTable`
	// We need to format `data.rows` to match pptxgenjs expectations if necessary
	const rawRows = [data.headers, ...data.rows]; // Combine headers and rows

	// Map raw cell data to PptxGenJS.TableCell objects
	const tableRowsFormatted: PptxGenJS.TableCell[][] = rawRows.map(row =>
		row.map(cellValue => {
			// Ensure the text property is always a string
			const text = typeof cellValue === 'string' ? cellValue : cellValue.toString();
			return { text };
		})
	);

	const tableOptions: PptxGenJS.TableProps = {
		x: data.options?.x ?? 0.5, // Default positions/size
		y: data.options?.y ?? (data.title ? 1.0 : 0.5), // Position below title if it exists
		w: data.options?.w ?? '90%',
		// colW: [], // Define column widths if needed
		// border: { type: 'solid', pt: 1, color: 'CCCCCC' },
		// autoPage: true, // If table might span multiple slides
		...data.options // Pass through any other options
	};

	// Refinement: pptxgenjs expects rows as array of objects or array of arrays. Ours is array of arrays.
	// It's often better to structure as [{header1: val, header2: val}, ...]
	// For now, this simpler structure works with basic addTable
	slide.addTable(tableRowsFormatted, tableOptions);
}


function addChartSlideContent(slide: PptxGenJS.Slide, type: SlideType, data: ChartData): void {
	let chartType: PptxGenJS.ChartType;

	switch (type) {
		case 'CHART_BAR': chartType = PptxGenJS.ChartType.bar; break;
		case 'CHART_LINE': chartType = PptxGenJS.ChartType.line; break;
		case 'CHART_PIE': chartType = PptxGenJS.ChartType.pie; break;
		case 'CHART_AREA': chartType = PptxGenJS.ChartType.area; break;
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

	const chartOptions: PptxGenJS.IChartOpts = {
		x: data.options?.x ?? 0.5, // Default positions/size
		y: data.options?.y ?? (data.title ? 1.0 : 0.5), // Position below title
		w: data.options?.w ?? '90%',
		h: data.options?.h ?? '80%',
		// Add specific chart options here (e.g., showLabel, legendPos, etc.)
		// Example:
		// showLegend: true,
		// legendPos: 'b',
		// title: data.title, // Chart title embedded in options
		...data.options // Pass through any other options
	};

	slide.addChart(chartType, chartDataForPptx, chartOptions);
}
