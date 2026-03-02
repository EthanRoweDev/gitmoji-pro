import OpenAI from 'openai';
import type { AiResult, Suggestion } from '../types/models.js';
import type { GitmojiConfig } from '../types/models.js';

const FALLBACK: AiResult = {
  primary: { emoji: '✨', type: 'feat', subject: 'update project changes' },
  alternatives: [
    { emoji: '🐛', type: 'fix', subject: 'fix implementation details' },
    { emoji: '♻️', type: 'refactor', subject: 'refactor code structure' },
  ],
};

function normalize(arr: Suggestion[] = []): Suggestion[] {
  return arr.filter((x) => x?.emoji && x?.type && x?.subject).slice(0, 5);
}

export async function generateCommit(diff: string, cfg: GitmojiConfig, extraPrompt?: string): Promise<AiResult> {
  if (!diff.trim()) throw new Error('No staged diff found. Please stage changes first.');
  if (!cfg.openaiApiKey) return FALLBACK;

  const client = new OpenAI({ apiKey: cfg.openaiApiKey });
  const prompt = `You are a gitmoji commit assistant.\nReturn strict JSON: {"primary": {"emoji":"...","type":"feat|fix|docs|style|refactor|perf|test|chore","subject":"..."}, "alternatives":[...], "reason":"..."}.\nSubject must be lowercase and <= 72 chars.\nAnalyze git diff:\n${diff.slice(0, 12000)}\nExtra user prompt: ${extraPrompt || ''}`;

  try {
    const res = await client.chat.completions.create({
      model: cfg.model,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    });
    const content = res.choices[0]?.message?.content || '{}';
    const parsed = JSON.parse(content) as AiResult;
    return {
      primary: parsed.primary || FALLBACK.primary,
      alternatives: normalize(parsed.alternatives).length ? normalize(parsed.alternatives) : FALLBACK.alternatives,
      reason: parsed.reason,
    };
  } catch {
    return FALLBACK;
  }
}
