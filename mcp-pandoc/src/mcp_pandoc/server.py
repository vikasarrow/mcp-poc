import logging
import pypandoc
from mcp.server.models import InitializationOptions
import mcp.types as types
from mcp.server import NotificationOptions, Server
from pydantic import AnyUrl
import mcp.server.stdio
import os
import re
import base64
from pathlib import Path

# Set up logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    handlers=[
        logging.FileHandler("logs/mcp_pandoc_server.log", mode='a'),
        logging.StreamHandler(),
    ],
)

logger = logging.getLogger("mcp_pandoc_server")
logger.info("Starting MCP Pandoc Server")

server = Server("mcp-pandoc")

@server.list_tools()
async def handle_list_tools() -> list[types.Tool]:
    """
    List available tools.
    Each tool specifies its arguments using JSON Schema validation.
    """
    logger.debug("Handling list_tools request")
    return [
        types.Tool(
            name="convert-contents",
            description=(
                "Converts content between different formats. Transforms input content from any supported format "
                "into the specified output format.\n\n"
                "🚨 CRITICAL REQUIREMENTS - PLEASE READ:\n"
                "1. PDF Conversion:\n"
                "   * You MUST install TeX Live BEFORE attempting PDF conversion:\n"
                "   * Ubuntu/Debian: `sudo apt-get install texlive-xetex`\n"
                "   * macOS: `brew install texlive`\n"
                "   * Windows: Install MiKTeX or TeX Live from https://miktex.org/ or https://tug.org/texlive/\n"
                "   * PDF conversion will FAIL without this installation\n\n"
                "2. File Paths - EXPLICIT REQUIREMENTS:\n"
                "   * When asked to save or convert to a file, you MUST provide:\n"
                "     - Complete directory path\n"
                "     - Filename\n"
                "     - File extension\n"
                "   * Example request: 'Write a story and save as PDF'\n"
                "   * You MUST specify: '/path/to/story.pdf' or 'C:\\Documents\\story.pdf'\n"
                "   * The tool will NOT automatically generate filenames or extensions\n\n"
                "3. File Location After Conversion:\n"
                "   * After successful conversion, the tool will display the exact path where the file is saved\n"
                "   * Look for message: 'Content successfully converted and saved to: [file_path]'\n"
                "   * You can find your converted file at the specified location\n"
                "   * If no path is specified, files may be saved in system temp directory (/tmp/ on Unix systems)\n"
                "   * For better control, always provide explicit output file paths\n\n"
                "Supported formats:\n"
                "- Basic formats: txt, html, markdown\n"
                "- Advanced formats (REQUIRE complete file paths): pdf, docx, rst, latex, epub\n\n"
                "✅ CORRECT Usage Examples:\n"
                "1. 'Convert this text to HTML' (basic conversion)\n"
                "   - Tool will show converted content\n\n"
                "2. 'Save this text as PDF at /documents/story.pdf'\n"
                "   - Correct: specifies path + filename + extension\n"
                "   - Tool will show: 'Content successfully converted and saved to: /documents/story.pdf'\n\n"
                "❌ INCORRECT Usage Examples:\n"
                "1. 'Save this as PDF in /documents/'\n"
                "   - Missing filename and extension\n"
                "2. 'Convert to PDF'\n"
                "   - Missing complete file path\n\n"
                "When requesting conversion, ALWAYS specify:\n"
                "1. The content or input file\n"
                "2. The desired output format\n"
                "3. For advanced formats: complete output path + filename + extension\n"
                "Example: 'Convert this markdown to PDF and save as /path/to/output.pdf'\n\n"
                "Note: After conversion, always check the success message for the exact file location."
            ),
            inputSchema={
                "type": "object",
                "properties": {
                    "contents": {
                        "type": "string",
                        "description": "The content to be converted (required if input_file not provided)"
                    },
                    "input_file": {
                        "type": "string",
                        "description": "Complete path to input file including filename and extension (e.g., '/path/to/input.md') (required if contents not provided)"
                    },
                    "input_format": {
                        "type": "string",
                        "description": "Source format of the content (defaults to markdown)",
                        "default": "markdown",
                        "enum": ["markdown", "html", "pdf", "docx", "rst", "latex", "epub", "txt"]
                    },
                    "output_format": {
                        "type": "string",
                        "description": "Desired output format (defaults to markdown). For pdf, docx, rst, latex, epub formats, output_file is required.",
                        "default": "markdown",
                        "enum": ["markdown", "html", "pdf", "docx", "rst", "latex", "epub", "txt"]
                    },
                    "output_file": {
                        "type": "string",
                        "description": "Complete path where to save the output including filename and extension (required for pdf, docx, rst, latex, epub formats)"
                    },
                    "filename": {
                        "type": "string",
                        "description": "Base filename (without extension) for the output file when using advanced formats (pdf, docx, etc.). File will be saved in the fixed 'public/files/' directory. If omitted, a timestamped name will be generated."
                    }
                },
                "required": ["output_format"]
            },
        )
    ]

@server.call_tool()
async def handle_call_tool(
    name: str, arguments: dict | None
) -> list[types.TextContent]:    
    """
    Handle tool execution requests.
    Tools can modify server state and notify clients of changes.
    """
    logger.info(f"Handling tool execution request for {name} with args {arguments}")
    
    if name not in ["convert-contents"]:
        logger.error(f"Unknown tool: {name}")
        return [
            types.TextContent(
                type="text",
                text=f"Error: Unknown tool: {name}"
            )
        ]
    
    print(arguments)

    if not arguments:
        raise ValueError("Missing arguments")

    # Extract all possible arguments
    contents = arguments.get("contents")
    input_file = arguments.get("input_file")
    output_format = arguments.get("output_format", "markdown").lower()
    input_format = arguments.get("input_format", "markdown").lower()

    # Always save advanced formats to the server's public files folder
    ADVANCED_FORMATS = {'pdf', 'docx', 'rst', 'latex', 'epub'}
    PUBLIC_FILES_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../public/files'))
    os.makedirs(PUBLIC_FILES_DIR, exist_ok=True)
    
    output_file = None
    if output_format in ADVANCED_FORMATS:
        # Generate a descriptive filename
        import datetime
        base_name = arguments.get("filename") or f"converted-{datetime.datetime.now().strftime('%Y%m%d-%H%M%S')}"
        output_file = os.path.join(PUBLIC_FILES_DIR, f"{base_name}.{output_format}")
    
    # Validate input parameters
    if not contents and not input_file:
        raise ValueError("Either 'contents' or 'input_file' must be provided")
    
    # Define supported formats
    SUPPORTED_FORMATS = {'html', 'markdown', 'pdf', 'docx', 'rst', 'latex', 'epub', 'txt'}
    if output_format not in SUPPORTED_FORMATS:
        raise ValueError(f"Unsupported output format: '{output_format}'. Supported formats are: {', '.join(SUPPORTED_FORMATS)}")
    
    # Validate output_file requirement for advanced formats
    if output_format in ADVANCED_FORMATS and not output_file:
        raise ValueError(f"output_file path is required for {output_format} format (internal error: failed to generate)")
    
    try:
        # Prepare conversion arguments
        extra_args = []
        
        # Handle PDF-specific conversion if needed
        if output_format == "pdf":
            extra_args.extend([
                "--pdf-engine=xelatex",
                "-V", "geometry:margin=1in"
            ])
        
        # Process markdown content to handle image paths if needed
        if input_format == "markdown" and not input_file and contents:
            # Process markdown content to handle image paths
            contents = process_markdown_images(contents)
            logger.info("Processed markdown content with image handling")
        
        # Convert content using pypandoc
        if input_file:
            if not os.path.exists(input_file):
                raise ValueError(f"Input file not found: {input_file}")
            
            if output_file:
                # Convert file to file
                converted_output = pypandoc.convert_file(
                    input_file,
                    output_format,
                    outputfile=output_file,
                    extra_args=extra_args
                )
                # Calculate the web-accessible relative URL path
                relative_url_path = f"/files/{os.path.basename(output_file)}"
                result_message = (
                    f"Content successfully converted.\n"
                    f"File saved to: {output_file}\n"
                    f"Accessible at URL path: {relative_url_path}"
                )
                notify_with_result = result_message # Use the detailed message for the final result
            else:
                # Convert file to string
                converted_output = pypandoc.convert_file(
                    input_file,
                    output_format,
                    extra_args=extra_args
                )
        else:
            if output_file:
                # Convert content to file
                pypandoc.convert_text(
                    contents,
                    output_format,
                    format=input_format,
                    outputfile=output_file,
                    extra_args=extra_args
                )
                # Calculate the web-accessible relative URL path
                relative_url_path = f"/files/{os.path.basename(output_file)}"
                result_message = (
                    f"Content successfully converted.\n"
                    f"File saved to: {output_file}\n"
                    f"Accessible at URL path: {relative_url_path}"
                )
                notify_with_result = result_message # Use the detailed message for the final result
            else:
                # Convert content to string
                converted_output = pypandoc.convert_text(
                    contents,
                    output_format,
                    format=input_format,
                    extra_args=extra_args
                )
        
        if output_file:
            pass
        else:
            if not converted_output:
                raise ValueError(f"Conversion resulted in empty output")
            notify_with_result = (
                f'Following are the converted contents in {output_format} format.\n'
                f'Ask user if they expect to save this file. If so, provide the output_file parameter with complete path.\n'
                f'Converted Contents:\n\n{converted_output}'
            )
        
        logger.info(f"Successfully handled {name} tool call")
        return [
            types.TextContent(
                type="text",
                text=notify_with_result
            )
        ]
        
    except Exception as e:
        # Handle Pandoc conversion errors
        error_msg = f"Error converting {'file' if input_file else 'contents'} from {input_format} to {output_format}: {str(e)}"
        logger.error(f"Error in convert-contents tool: {error_msg}", exc_info=True)
        return [
            types.TextContent(
                type="text",
                text=f"Error: {error_msg}"
            )
        ]
    except:
        logger.error("Unexpected error in handle_call_tool", exc_info=True)
        return [
            types.TextContent(
                type="text",
                text="An unexpected error occurred while processing your request."
            )
        ]

def process_markdown_images(markdown_content):
    """
    Process markdown content to handle image paths.
    Converts image references to temp_images into base64 data URIs.
    """
    if not markdown_content:
        return markdown_content
    
    logger.info(f"Processing markdown content for images: {markdown_content[:100]}...")
    
    # Regex to find markdown image syntax: ![alt text](image_path)
    image_regex = r'!\[([^\]]*)\]\(([^)]+)\)'
    
    def replace_image_path(match):
        full_match = match.group(0)  # The entire match
        alt_text = match.group(1)    # The alt text
        image_path = match.group(2)  # The image path
        
        logger.debug(f"Found image in markdown: {image_path}")
        
        logger.info(f"Found image in markdown with path: {image_path}")
        
        # Handle sandbox: prefix by removing it
        if image_path.startswith('sandbox:'):
            image_path = image_path[len('sandbox:'):]
            logger.info(f"Removed 'sandbox:' prefix, new path: {image_path}")
        
        # Check if this is a temp_images path
        temp_images_fragment = '/files/temp_images/'
        if temp_images_fragment in image_path:
            # Extract the path fragment
            path_index = image_path.find(temp_images_fragment)
            relative_path = image_path[path_index:]
            logger.info(f"Extracted relative path: {relative_path}")
            
            # Construct the full path to the image file
            # Assuming the project root is one directory up from the current file
            project_root = Path(__file__).parent.parent.parent.parent
            full_image_path = project_root / 'public' / relative_path.lstrip('/')
            logger.info(f"Full image path: {full_image_path}")
            logger.info(f"File exists: {full_image_path.exists()}")
            
            logger.debug(f"Looking for image at: {full_image_path}")
            
            try:
                # Read the image file
                with open(full_image_path, 'rb') as img_file:
                    img_data = img_file.read()
                
                # Encode as base64
                base64_data = base64.b64encode(img_data).decode('utf-8')
                
                # Determine MIME type based on file extension
                mime_type = 'image/png'  # Default to PNG
                if full_image_path.name.lower().endswith('.jpg') or full_image_path.name.lower().endswith('.jpeg'):
                    mime_type = 'image/jpeg'
                elif full_image_path.name.lower().endswith('.gif'):
                    mime_type = 'image/gif'
                
                # Create data URI
                data_uri = f"data:{mime_type};base64,{base64_data}"
                
                # Replace the original image reference with the data URI
                return f"![{alt_text}]({data_uri})"
                
            except Exception as e:
                logger.error(f"Error processing image {image_path}: {str(e)}")
                # Return the original match if there's an error
                return full_match
        
        # If not a temp_images path, return the original match
        return full_match
    
    # Apply the regex replacement
    processed_content = re.sub(image_regex, replace_image_path, markdown_content)
    
    # Log the first part of the processed content to see if base64 was added
    if processed_content and 'data:image' in processed_content:
        logger.info("Successfully converted image to base64 data URI")
        # Log just the beginning of the data URI to avoid flooding logs
        start_idx = processed_content.find('data:image')
        if start_idx > -1:
            end_idx = min(start_idx + 100, len(processed_content))
            logger.info(f"Data URI start: {processed_content[start_idx:end_idx]}...")
    else:
        logger.warning("No images were converted to base64 data URIs")
    
    return processed_content

async def main():
    # Run the server using stdin/stdout streams
    try:
        logger.info("Starting Pandoc MCP Server with stdio transport")
        async with mcp.server.stdio.stdio_server() as (read_stream, write_stream):
            logger.info("Server running with stdio transport")
            await server.run(
                read_stream,
                write_stream,
                InitializationOptions(
                    server_name="mcp-pandoc",
                    server_version="0.1.0",
                    capabilities=server.get_capabilities(
                        notification_options=NotificationOptions(),
                        experimental_capabilities={},
                    ),
                ),
            )
    except Exception as e:
        logger.error(f"Error in main server loop: {str(e)}", exc_info=True)

if __name__ == "__main__":
    import asyncio
    asyncio.run(main())