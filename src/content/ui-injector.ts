import { BADGE_ID, LEVEL_DESCRIPTIONS } from '../shared/constants';
import type { BadgeState, CambridgeLevel } from '../shared/types';

function getTooltipText(level: CambridgeLevel, reasoning?: string): string {
  const description = LEVEL_DESCRIPTIONS[level] || '';
  return reasoning ? `${description}\n\n${reasoning}` : description;
}

function createBadgeElement(state: BadgeState): HTMLDivElement {
  const badge = document.createElement('div');
  badge.id = BADGE_ID;
  badge.className = `cici-badge cici-badge--${state.status}`;

  if (state.status === 'loading') {
    badge.innerHTML = `
      <span class="cici-badge__spinner"></span>
      <span class="cici-badge__text">Analyzing level...</span>
    `;
  } else if (state.status === 'success' && state.level) {
    const levelLower = state.level.toLowerCase();
    badge.innerHTML = `
      <span class="cici-badge__level cici-badge__level--${levelLower}">${state.level}</span>
      <span class="cici-badge__label">Reading Level</span>
      ${state.confidence ? `<span class="cici-badge__confidence cici-badge__confidence--${state.confidence}">${state.confidence}</span>` : ''}
    `;
    badge.title = getTooltipText(state.level, state.message);
  } else {
    badge.innerHTML = `
      <span class="cici-badge__icon">!</span>
      <span class="cici-badge__text">${state.message || 'Analysis failed'}</span>
    `;
    if (state.message) {
      badge.title = state.message;
    }
  }

  return badge;
}

function findInsertionPoint(): Element | null {
  const selectors = [
    '[data-testid="bookTitle"]',
    'h1.Text__title1',
    'h1[data-testid="bookTitle"]',
    '.BookPageTitleSection',
    '#bookTitle',
    'h1',
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element) {
      return element.closest('.BookPageTitleSection') || element.parentElement || element;
    }
  }

  return null;
}

export function injectBadge(state: BadgeState): void {
  const existing = document.getElementById(BADGE_ID);
  if (existing) {
    existing.remove();
  }

  const badge = createBadgeElement(state);
  const insertionPoint = findInsertionPoint();

  if (insertionPoint) {
    insertionPoint.insertAdjacentElement('afterend', badge);
  } else {
    const mainContent = document.querySelector('main, .BookPage, [role="main"]');
    if (mainContent) {
      mainContent.prepend(badge);
    } else {
      console.warn('[CICI] Could not find insertion point for badge');
      document.body.prepend(badge);
    }
  }

  console.log('[CICI] Badge injected:', state.status);
}

export function removeBadge(): void {
  const existing = document.getElementById(BADGE_ID);
  if (existing) {
    existing.remove();
  }
}
