export const CACHE_VERSION = '1.0';
export const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
export const CACHE_STORAGE_KEY = 'analysisCache';
export const API_KEY_STORAGE_KEY = 'apiKey';

export const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
export const OPENAI_MODEL = 'gpt-4o-mini';

export const BADGE_ID = 'cici-reading-level-badge';

export const LEVEL_COLORS: Record<string, string> = {
  a1: '#4CAF50',
  a2: '#8BC34A',
  b1: '#FFC107',
  b2: '#FF9800',
  c1: '#F44336',
  c2: '#9C27B0',
};

export const LEVEL_DESCRIPTIONS: Record<string, string> = {
  A1: 'Beginner - Very simple texts with familiar words and basic phrases',
  A2: 'Elementary - Short, simple texts with common everyday vocabulary',
  B1: 'Intermediate - Texts on familiar matters with standard language',
  B2: 'Upper-Intermediate - Complex texts on concrete and abstract topics',
  C1: 'Advanced - Long, demanding texts with implicit meaning',
  C2: 'Proficiency - Virtually all written forms including complex texts',
};
