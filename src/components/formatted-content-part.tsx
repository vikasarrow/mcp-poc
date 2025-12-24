"use client";

import { FormattedContent } from "./formatted-content";

interface FormattedContentPartProps {
  part: {
    type: "formatted-content";
    format: "summary" | "table" | "list" | "card" | "alert";
    title?: string;
    content: string;
  };
}

/**
 * Component for rendering formatted content parts in the message stream.
 * This is used to display user-friendly, formatted information from the AI.
 */
export const FormattedContentPart = ({ part }: FormattedContentPartProps) => {
  return (
    <FormattedContent
      format={part.format}
      title={part.title}
      content={part.content}
    />
  );
};
