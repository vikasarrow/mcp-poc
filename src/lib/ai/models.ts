import { openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";
import { anthropic } from "@ai-sdk/anthropic";
import { xai } from "@ai-sdk/xai";
import { LanguageModel } from "ai";

export const allModels = {
  openai: {
    "4o-mini": openai("gpt-4o-mini", {}),
    "gpt-4.1": openai("gpt-4.1"),
    "gpt-4.1-mini": openai("gpt-4.1-mini"),
    "4o": openai("gpt-4o"),
    "o4-mini": openai("o4-mini", {
      reasoningEffort: "medium",
    }),
  },
  google: {
    "gemini-2.0": google("gemini-2.0-flash-001"), // Latest stable version
    "gemini-2.0-thinking": google("gemini-2.0-flash-001"), // Latest stable version
    "gemini-2.0-lite": google("gemini-2.0-flash-lite"), // New: Cost efficiency and low latency
    "gemini-2.5-pro": google("gemini-2.5-pro-preview-06-05"), // Updated to latest preview
    "gemini-2.5-flash": google("gemini-2.5-flash-preview-05-20"), // Updated to latest preview
  },
  anthropic: {
    "claude-4-opus": anthropic("claude-opus-4-20250514"),
    "claude-4-sonnet": anthropic("claude-sonnet-4-20250514"),
    "claude-3-7-sonnet": anthropic("claude-3-7-sonnet-20250219"),
    "claude-3-5-sonnet": anthropic("claude-3-5-sonnet-latest"),
  },
  xai: {
    "grok-2": xai("grok-2-1212"),
    "grok-3-mini": xai("grok-3-mini-beta"),
    "grok-3": xai("grok-3-beta"),
  },
} as const;

export const isToolCallUnsupported = (model: LanguageModel) => {
  return [
    allModels.openai["o4-mini"],
    allModels.google["gemini-2.0-thinking"],
    allModels.xai["grok-3"],
    allModels.xai["grok-3-mini"],
    allModels.google["gemini-2.0-thinking"],
  ].includes(model);
};

export const DEFAULT_MODEL = "gpt-4.1-mini";

const fallbackModel = allModels.openai[DEFAULT_MODEL];

export const customModelProvider = {
  modelsInfo: Object.keys(allModels).map((provider) => {
    return {
      provider,
      models: Object.keys(allModels[provider]).map((name) => {
        return {
          name,
          isToolCallUnsupported: isToolCallUnsupported(
            allModels[provider][name],
          ),
        };
      }),
    };
  }),
  getModel: (model?: string): LanguageModel => {
    return (Object.values(allModels).find((models) => {
      return models[model!];
    })?.[model!] ?? fallbackModel) as LanguageModel;
  },
};
