"use client";

import React from "react";

interface FormattedContentProps {
  format: "summary" | "table" | "list" | "card" | "alert";
  title?: string;
  content: string;
}

/**
 * Component for rendering formatted content from the AI.
 * This is used to display user-friendly, formatted information.
 */
export const FormattedContent: React.FC<FormattedContentProps> = ({
  format,
  title,
  content,
}) => {
  switch (format) {
    case "table":
      return (
        <div className="my-4 overflow-x-auto">
          {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
          <div className="border rounded-md">
            <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content }}></div>
          </div>
        </div>
      );
    case "list":
      return (
        <div className="my-4">
          {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
          <div className="pl-4">
            <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content }}></div>
          </div>
        </div>
      );
    case "card":
      return (
        <div className="my-4 p-4 border rounded-md bg-card text-card-foreground shadow-sm">
          {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
          <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content }}></div>
        </div>
      );
    case "alert":
      return (
        <div className="my-4 p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20 rounded-md">
          {title && (
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <span className="mr-2">⚠️</span>
              {title}
            </h3>
          )}
          <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content }}></div>
        </div>
      );
    case "summary":
    default:
      return (
        <div className="my-4">
          {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
          <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content }}></div>
        </div>
      );
  }
};
