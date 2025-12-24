# Chart Image Handling Workflow (Image URLs to PDF)

This document details the specific steps involved when the chatbot needs to include a chart (typically generated as an image file) into a document format like PDF, which requires proper image embedding.

## The Challenge

*   Charting tools like Vega-Lite generate images and save them as files in a temporary directory (`public/files/temp_images/`).
*   The AI agent references these images in markdown using paths like `![Chart Title](sandbox:/files/temp_images/uuid.png)` or `![Chart Title](image_url:/files/temp_images/uuid.png)`.
*   However, Pandoc's PDF generation process requires these images to be accessible where the Pandoc server is running.
*   The paths in markdown may use different prefixes (sandbox:, image_url:) that don't correspond to actual filesystem paths.

## The Solution: Server-Side Image Processing

To overcome this, the application implements an image processing step within the **Pandoc Server** (`mcp-pandoc/src/mcp_pandoc/server.py`) that detects image references in markdown and converts them to base64 data URIs that can be directly embedded in the PDF.

## Step-by-Step Workflow

1.  **Chart Generation:** The LLM decides to include a chart and calls the `vegalite-server_visualize_data` MCP tool.
2.  **Image File Created:** The Vega-Lite server generates the chart and saves it as a PNG file in `public/files/temp_images/` with a UUID filename.
3.  **Image URL Returned:** The Vega-Lite server returns a URL to the saved image (e.g., `image_url:/files/temp_images/41552f94-94da-4fce-92e2-bc47b8d0d4d5.png`).
4.  **Markdown Construction:** The LLM incorporates this chart into a Markdown document using standard image syntax: `![Chart Description](image_url:/files/temp_images/41552f94-94da-4fce-92e2-bc47b8d0d4d5.png)`.
5.  **Pandoc Request:** The LLM decides to convert this Markdown to PDF and invokes the `pandoc-server_convert-contents` tool, passing the Markdown string in the `contents` parameter.
6.  **Process Markdown Images:** The Pandoc server's `process_markdown_images` function is called before conversion.
7.  **Detect Image References:** The function scans the markdown content using regex to find all image references (`![alt text](path)`).
8.  **Filter Temp Images:** For each image reference, it checks if the path contains `/files/temp_images/`.
9.  **Read Image Files:** For matching paths, it constructs the full filesystem path and reads the image file from disk.
10. **Convert to Base64:** The image data is converted to a base64 string.
11. **Create Data URI:** A data URI is created with the appropriate MIME type (e.g., `data:image/png;base64,ABC123...`).
12. **Replace in Markdown:** The original image reference is replaced with a new one using the data URI.
13. **Invoke Pandoc:** The Pandoc server calls `pypandoc.convert_text` with the modified Markdown containing data URIs.
14. **PDF Generation:** Pandoc (via XeLaTeX) processes the Markdown and embeds the images from the data URIs into the final PDF document.
15. **Save PDF:** The resulting PDF is saved to the location specified in the `output_file` parameter.
16. **Response:** A success message with the PDF file path is sent back to the user.

## UI Enhancements

The UI has been improved to maintain visibility of chart images even when subsequent tool calls are made:

1. **Chart Preservation:** The `message.tsx` component now specifically preserves `vegalite-server_visualize_data` tool calls in the UI, even when followed by other tool calls like PDF conversion.
2. **Visual Indicators:** Charts now include a small caption indicating they are generated charts, providing better context to users.

## Cleanup

*   **Note:** The current implementation saves images to `public/files/temp_images/` but does not include an automatic cleanup mechanism. These temporary image files will persist.
*   **Future Enhancement:** A cleanup strategy could be implemented (e.g., deleting files older than a certain time, or implementing a session-based cleanup mechanism).

## Advantages of Server-Side Processing

*   **Flexibility:** The system can handle various image path formats (sandbox:, image_url:, etc.) by focusing on the common `/files/temp_images/` fragment.
*   **Robustness:** Detailed logging helps diagnose any issues with image processing.
*   **Separation of Concerns:** The Pandoc server handles its own image processing, keeping the MCP client code cleaner and more focused.
*   **Future Extensibility:** The image processing logic can be extended to handle additional image formats or sources without modifying the client code.
