# MCP Pandoc Server

This document describes the Python-based MCP server responsible for handling document conversions using the Pandoc utility.

## Location

*   Source Code: `mcp-pandoc/src/mcp_pandoc/server.py`
*   Project Configuration: `mcp-pandoc/pyproject.toml`

## Purpose

The primary role of this server is to expose the functionality of the powerful Pandoc document converter as a tool callable via the Model Context Protocol (MCP). This allows the AI chatbot to request conversions between various markup formats (like Markdown, HTML) and output formats (like PDF, DOCX, HTML, plain text).

## Dependencies

*   **`mcp-server-python`**: The core library providing the MCP server framework in Python.
*   **`pypandoc`**: A Python wrapper around the Pandoc command-line tool. It requires Pandoc itself to be installed on the system where the server runs.
*   **`python-dotenv`**: For loading environment variables (if needed).
*   **`loguru`**: For enhanced logging capabilities.

Dependencies are managed using Poetry (`pyproject.toml`).

## Key Tool: `convert-contents`

This is the main tool exposed by the server.

*   **Description:** Converts the provided content string from one format to another using Pandoc, optionally saving the output to a file.
*   **Input Schema (`parameters`):**
    *   `contents` (string, required): The actual text content to be converted (e.g., Markdown, HTML).
    *   `input_format` (string, optional): The format of the `contents` string (e.g., 'markdown', 'html'). Pandoc is often good at auto-detecting this, but specifying it can be more reliable.
    *   `output_format` (string, required): The desired format for the output (e.g., 'pdf', 'docx', 'html', 'plain').
    *   `output_file` (string, optional): The **absolute or relative path** where the converted output should be saved. If provided, the conversion result is written to this file. If omitted, the converted content might be returned directly (though the current implementation focuses on file output).
    *   `extra_args` (array of strings, optional): Additional command-line arguments to pass directly to the Pandoc executable (e.g., `["--pdf-engine=xelatex", "--variable", "geometry:margin=1in"]`).

## Workflow & Interaction

1.  **Receives Request:** The server listens for `call_tool` requests from the MCP client layer (`create-mcp-client.ts`).
2.  **Parses Parameters:** It extracts the `contents`, `output_format`, `output_file`, etc., from the request.
3.  **Handles Image Paths:**
    *   The server now includes built-in image processing capabilities via the `process_markdown_images` function.
    *   When receiving markdown content, it scans for image references using the pattern `![alt text](path)`.
    *   For images with paths containing `/files/temp_images/`, it automatically:
        *   Locates the image file in the filesystem (handling various path prefixes like `sandbox:` or `image_url:`).
        *   Reads the image data and converts it to a base64 string.
        *   Creates a data URI (e.g., `data:image/png;base64,...`) and replaces the original image reference.
    *   This allows the server to handle image references directly without requiring client-side preprocessing.
4.  **Invokes Pandoc:** It calls `pypandoc.convert_text(...)`, passing the received (and potentially client-modified) `contents`, formats, `output_file` path, and any `extra_args`.
    *   The server is configured to use `xelatex` as the PDF engine (`--pdf-engine=xelatex`) by default in its `extra_args`, which generally offers better Unicode and font support than the default pdflatex. This requires a functional TeX Live (or similar LaTeX distribution) installation with `xelatex` available on the server's system.
5.  **Saves Output:** `pypandoc` executes the Pandoc command. Pandoc reads the input, processes it (including reading linked image files if paths are correct), and generates the output file at the specified `output_file` location.
6.  **Returns Result:** The server sends a confirmation response back to the MCP client, typically indicating success or failure and potentially including the path to the generated file.

## Setup & Running

1.  **Install Pandoc:** Ensure Pandoc is installed system-wide.
2.  **Install TeX Live (for PDF):** Ensure a LaTeX distribution like TeX Live (with `xelatex`) is installed.
3.  **Install Dependencies:** Navigate to the `mcp-pandoc/` directory and run `poetry install`.
4.  **Run:** Execute the server using `poetry run python src/mcp_pandoc/server.py`. The specific command might be configured in `.mcp-config.json` for the chatbot to launch it (e.g., using stdio transport).

## Logging & Error Handling

The server uses Python's standard logging module for logging requests, errors, and processing steps. It includes:

* Comprehensive logging for image processing steps
* Detailed error reporting for file access issues
* Diagnostic information about image conversions
* Status updates for each stage of the document conversion process

This enhanced logging helps diagnose issues with image embedding and document conversion.
