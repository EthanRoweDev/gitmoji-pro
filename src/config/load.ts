import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import yaml from 'js-yaml';
import type { GitmojiConfig } from '../types/models.js';

const defaults: GitmojiConfig = {
  provider: 'openai',
  model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  openaiApiKey: process.env.OPENAI_API_KEY,
};

function readConfigFile(file: string): Partial<GitmojiConfig> {
  if (!fs.existsSync(file)) return {};
  const raw = fs.readFileSync(file, 'utf8');
  if (!raw.trim()) return {};
  if (file.endsWith('.json') || raw.trim().startsWith('{')) return JSON.parse(raw);
  return (yaml.load(raw) as Partial<GitmojiConfig>) || {};
}

export function loadConfig(cwd = process.cwd()): GitmojiConfig {
  const globalPath = path.join(os.homedir(), '.gitmojirc');
  const projectPath = path.join(cwd, '.gitmojirc');

  const globalCfg = readConfigFile(globalPath);
  const projectCfg = readConfigFile(projectPath);

  return {
    ...defaults,
    ...globalCfg,
    ...projectCfg,
    openaiApiKey: process.env.OPENAI_API_KEY || projectCfg.openaiApiKey || globalCfg.openaiApiKey || defaults.openaiApiKey,
  };
}
