// Chrome Built-in AI API Type Definitions (Updated 2025)

// Common types
type AIAvailability = 'readily' | 'after-download' | 'no';

export interface AICreateMonitor extends EventTarget {
  ondownloadprogress: ((this: AICreateMonitor, ev: ProgressEvent) => any) | null;
}

// ===== LANGUAGE MODEL (Prompt API) =====
export interface LanguageModelCapabilities {
  available: AIAvailability;
  defaultTopK?: number;
  maxTopK?: number;
  defaultTemperature?: number;
  maxTemperature?: number;
}

export interface LanguageModelCreateOptions {
  signal?: AbortSignal;
  monitor?: (monitor: AICreateMonitor) => void;
  systemPrompt?: string;
  initialPrompts?: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  topK?: number;
  temperature?: number;
}

export interface LanguageModelSession {
  prompt(input: string, options?: { signal?: AbortSignal }): Promise<string>;
  promptStreaming(input: string, options?: { signal?: AbortSignal }): ReadableStream<string>;
  countPromptTokens(input: string): Promise<number>;
  maxTokens: number;
  tokensSoFar: number;
  tokensLeft: number;
  topK: number;
  temperature: number;
  clone(): Promise<LanguageModelSession>;
  destroy(): void;
}

// ===== WRITER API =====
export interface WriterCreateOptions {
  signal?: AbortSignal;
  monitor?: (monitor: AICreateMonitor) => void;
  sharedContext?: string;
  tone?: 'formal' | 'neutral' | 'casual';
  format?: 'markdown' | 'plain-text';
  length?: 'short' | 'medium' | 'long';
  expectedInputLanguages?: string[];
  expectedContextLanguages?: string[];
  outputLanguage?: string;
}

export interface Writer {
  write(writingTask: string, options?: { context?: string; signal?: AbortSignal }): Promise<string>;
  writeStreaming(writingTask: string, options?: { context?: string; signal?: AbortSignal }): ReadableStream<string>;
  destroy(): void;
}

// ===== REWRITER API =====
export interface RewriterCreateOptions {
  signal?: AbortSignal;
  monitor?: (monitor: AICreateMonitor) => void;
  sharedContext?: string;
  tone?: 'as-is' | 'more-formal' | 'more-casual';
  format?: 'as-is' | 'markdown' | 'plain-text';
  length?: 'as-is' | 'shorter' | 'longer';
  expectedInputLanguages?: string[];
  expectedContextLanguages?: string[];
  outputLanguage?: string;
}

export interface Rewriter {
  rewrite(input: string, options?: { context?: string; signal?: AbortSignal }): Promise<string>;
  rewriteStreaming(input: string, options?: { context?: string; signal?: AbortSignal }): ReadableStream<string>;
  destroy(): void;
}

// ===== TRANSLATOR API =====
export interface TranslatorAvailabilityOptions {
  sourceLanguage: string;
  targetLanguage: string;
}

export interface TranslatorCreateOptions {
  sourceLanguage: string;
  targetLanguage: string;
  signal?: AbortSignal;
  monitor?: (monitor: AICreateMonitor) => void;
}

export interface Translator {
  translate(input: string, options?: { signal?: AbortSignal }): Promise<string>;
  translateStreaming(input: string, options?: { signal?: AbortSignal }): ReadableStream<string>;
  destroy(): void;
}

// ===== SUMMARIZER API =====
export interface SummarizerCreateOptions {
  signal?: AbortSignal;
  monitor?: (monitor: AICreateMonitor) => void;
  type?: 'key-points' | 'tl;dr' | 'teaser' | 'headline';
  format?: 'markdown' | 'plain-text';
  length?: 'short' | 'medium' | 'long';
  sharedContext?: string;
  expectedInputLanguages?: string[];
  outputLanguage?: string;
}

export interface Summarizer {
  summarize(input: string, options?: { context?: string; signal?: AbortSignal }): Promise<string>;
  summarizeStreaming(input: string, options?: { context?: string; signal?: AbortSignal }): ReadableStream<string>;
  destroy(): void;
}

// ===== GLOBAL DECLARATIONS =====
declare global {
  // Language Model (Prompt API)
  const LanguageModel: {
    availability(): Promise<{ available: AIAvailability }>;
    params(): Promise<{
      defaultTopK: number;
      maxTopK: number;
      defaultTemperature: number;
      maxTemperature: number;
    }>;
    create(options?: LanguageModelCreateOptions): Promise<LanguageModelSession>;
  };

  // Writer API
  const Writer: {
    availability(): Promise<AIAvailability>;
    create(options?: WriterCreateOptions): Promise<Writer>;
  };

  // Rewriter API
  const Rewriter: {
    availability(): Promise<AIAvailability>;
    create(options?: RewriterCreateOptions): Promise<Rewriter>;
  };

  // Translator API
  const Translator: {
    availability(options: TranslatorAvailabilityOptions): Promise<AIAvailability>;
    create(options: TranslatorCreateOptions): Promise<Translator>;
  };

  // Summarizer API
  const Summarizer: {
    availability(): Promise<AIAvailability>;
    create(options?: SummarizerCreateOptions): Promise<Summarizer>;
  };

  interface Window {
    LanguageModel?: typeof LanguageModel;
    Writer?: typeof Writer;
    Rewriter?: typeof Rewriter;
    Translator?: typeof Translator;
    Summarizer?: typeof Summarizer;
  }
}

export {};
