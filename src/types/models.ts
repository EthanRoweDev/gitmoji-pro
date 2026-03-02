export type CommitType = 'feat' | 'fix' | 'docs' | 'style' | 'refactor' | 'perf' | 'test' | 'chore';

export interface Suggestion {
  emoji: string;
  type: CommitType;
  subject: string;
}

export interface AiResult {
  primary: Suggestion;
  alternatives: Suggestion[];
  reason?: string;
}

export interface GitmojiConfig {
  provider: 'openai' | 'ollama';
  model: string;
  openaiApiKey?: string;
  ollamaModel?: string;
  defaultType?: CommitType;
}
