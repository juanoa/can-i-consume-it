import { extractBookData, isBookPage } from './extractor';
import { injectBadge } from './ui-injector';
import type { AnalyzeBookMessage, AnalyzeBookResponse } from '../shared/types';

async function analyzeCurrentPage(): Promise<void> {
  if (!isBookPage()) {
    console.log('[CICI] Not a book page, skipping');
    return;
  }

  console.log('[CICI] Book page detected, starting analysis');

  const bookData = extractBookData();
  if (!bookData) {
    console.warn('[CICI] Could not extract book data');
    injectBadge({
      status: 'error',
      message: 'Could not read book information',
    });
    return;
  }

  injectBadge({ status: 'loading' });

  try {
    const message: AnalyzeBookMessage = {
      type: 'ANALYZE_BOOK',
      payload: bookData,
    };

    const response: AnalyzeBookResponse = await chrome.runtime.sendMessage(message);

    if (response.success) {
      injectBadge({
        status: 'success',
        level: response.result.level,
        confidence: response.result.confidence,
        message: response.result.reasoning,
      });
    } else {
      injectBadge({
        status: 'error',
        message: response.error,
      });
    }
  } catch (error) {
    console.error('[CICI] Error sending message:', error);
    injectBadge({
      status: 'error',
      message: 'Extension error. Please refresh the page.',
    });
  }
}

function init(): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => analyzeCurrentPage());
  } else {
    analyzeCurrentPage();
  }

  let lastUrl = location.href;
  const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      console.log('[CICI] URL changed, re-analyzing');
      setTimeout(() => analyzeCurrentPage(), 500);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

init();
console.log('[CICI] Content script loaded');
