import { getApiKey } from '../shared/storage';
import { getCachedResult, cacheResult, getCacheKey } from '../utils/cache';
import { analyzeWithOpenAI } from '../utils/openai';
import type { ExtensionMessage, AnalyzeBookResponse, BookData } from '../shared/types';

async function handleAnalyzeBook(bookData: BookData): Promise<AnalyzeBookResponse> {
  try {
    const cacheKey = getCacheKey(bookData.isbn, bookData.title);
    const cached = await getCachedResult(cacheKey);

    if (cached) {
      console.log('[CICI] Cache hit for:', bookData.title);
      return { success: true, result: cached };
    }

    console.log('[CICI] Cache miss, calling OpenAI for:', bookData.title);

    const apiKey = await getApiKey();
    if (!apiKey) {
      return {
        success: false,
        error: 'API key not configured. Click the extension icon to add your OpenAI API key.',
      };
    }

    const result = await analyzeWithOpenAI(bookData, apiKey);

    await cacheResult(cacheKey, result);
    console.log('[CICI] Analysis complete:', result.level);

    return { success: true, result };
  } catch (error) {
    console.error('[CICI] Analysis error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';

    if (message.includes('401') || message.includes('invalid')) {
      return {
        success: false,
        error: 'Invalid API key. Please check your OpenAI API key in settings.',
      };
    }

    if (message.includes('429') || message.includes('rate')) {
      return {
        success: false,
        error: 'Rate limited. Please try again in a moment.',
      };
    }

    if (message.includes('insufficient_quota')) {
      return {
        success: false,
        error: 'OpenAI quota exceeded. Please check your billing.',
      };
    }

    return { success: false, error: message };
  }
}

chrome.runtime.onMessage.addListener(
  (message: ExtensionMessage, _sender, sendResponse: (response: AnalyzeBookResponse) => void) => {
    if (message.type === 'ANALYZE_BOOK') {
      handleAnalyzeBook(message.payload).then(sendResponse);
      return true;
    }
    return false;
  }
);

console.log('[CICI] Service worker initialized');
