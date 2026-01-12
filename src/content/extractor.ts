import type { BookData } from '../shared/types';

interface JsonLdBook {
  '@type': string;
  name?: string;
  author?: { name?: string } | { name?: string }[] | string;
  description?: string;
  isbn?: string;
  numberOfPages?: number;
  inLanguage?: string;
  datePublished?: string;
  publisher?: { name?: string } | string;
  aggregateRating?: {
    ratingValue?: number;
    ratingCount?: number;
  };
}

function extractJsonLd(): Partial<BookData> | null {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');

  for (const script of scripts) {
    try {
      const data = JSON.parse(script.textContent || '');

      const book = Array.isArray(data)
        ? data.find((item) => item['@type'] === 'Book')
        : data['@type'] === 'Book'
          ? data
          : null;

      if (!book) continue;

      const jsonLd = book as JsonLdBook;

      let author = '';
      if (typeof jsonLd.author === 'string') {
        author = jsonLd.author;
      } else if (Array.isArray(jsonLd.author)) {
        author = jsonLd.author.map((a) => (typeof a === 'string' ? a : a.name || '')).join(', ');
      } else if (jsonLd.author?.name) {
        author = jsonLd.author.name;
      }

      let publisher = null;
      if (typeof jsonLd.publisher === 'string') {
        publisher = jsonLd.publisher;
      } else if (jsonLd.publisher?.name) {
        publisher = jsonLd.publisher.name;
      }

      let publicationYear = null;
      if (jsonLd.datePublished) {
        const match = jsonLd.datePublished.match(/\d{4}/);
        if (match) {
          publicationYear = parseInt(match[0], 10);
        }
      }

      return {
        title: jsonLd.name || '',
        author,
        description: jsonLd.description || '',
        isbn: jsonLd.isbn || null,
        pageCount: jsonLd.numberOfPages || null,
        language: jsonLd.inLanguage || 'English',
        publicationYear,
        publisher,
        averageRating: jsonLd.aggregateRating?.ratingValue || null,
        ratingsCount: jsonLd.aggregateRating?.ratingCount || null,
      };
    } catch {
      continue;
    }
  }

  return null;
}

function extractFromDom(): Partial<BookData> {
  const getTextContent = (selector: string): string => {
    const el = document.querySelector(selector);
    return el?.textContent?.trim() || '';
  };

  const title =
    getTextContent('[data-testid="bookTitle"]') ||
    getTextContent('h1.Text__title1') ||
    getTextContent('h1');

  const author =
    getTextContent('[data-testid="name"]') ||
    getTextContent('.ContributorLink__name') ||
    getTextContent('a.authorName span');

  const descriptionEl =
    document.querySelector('[data-testid="description"]') ||
    document.querySelector('.BookPageMetadataSection__description') ||
    document.querySelector('#description span');
  const description = descriptionEl?.textContent?.trim() || '';

  const genreElements =
    document.querySelectorAll('[data-testid="genresList"] a') ||
    document.querySelectorAll('.BookPageMetadataSection__genreButton');
  const genres = Array.from(genreElements)
    .map((el) => el.textContent?.trim())
    .filter((g): g is string => Boolean(g))
    .slice(0, 5);

  const pagesText =
    getTextContent('[data-testid="pagesFormat"]') ||
    getTextContent('.FeaturedDetails [data-testid="pagesFormat"]');
  let pageCount: number | null = null;
  const pagesMatch = pagesText.match(/(\d+)\s*pages?/i);
  if (pagesMatch) {
    pageCount = parseInt(pagesMatch[1], 10);
  }

  const reviewElements = document.querySelectorAll(
    '[data-testid="reviewCard"] .ReviewText__content, .reviewText'
  );
  const reviews = Array.from(reviewElements)
    .slice(0, 3)
    .map((el) => {
      const text = el.textContent?.trim() || '';
      return text.length > 500 ? text.slice(0, 500) + '...' : text;
    })
    .filter((r) => r.length > 20);

  return {
    title,
    author,
    description,
    genres,
    pageCount,
    reviews,
  };
}

export function extractBookData(): BookData | null {
  const jsonLdData = extractJsonLd();
  const domData = extractFromDom();

  const merged: BookData = {
    title: jsonLdData?.title || domData.title || '',
    author: jsonLdData?.author || domData.author || '',
    description: jsonLdData?.description || domData.description || '',
    genres: domData.genres || [],
    pageCount: jsonLdData?.pageCount || domData.pageCount || null,
    language: jsonLdData?.language || 'English',
    isbn: jsonLdData?.isbn || null,
    publicationYear: jsonLdData?.publicationYear || null,
    publisher: jsonLdData?.publisher || null,
    averageRating: jsonLdData?.averageRating || null,
    ratingsCount: jsonLdData?.ratingsCount || null,
    reviews: domData.reviews || [],
  };

  if (!merged.title) {
    console.warn('[CICI] Could not extract book title');
    return null;
  }

  console.log('[CICI] Extracted book data:', {
    title: merged.title,
    author: merged.author,
    genres: merged.genres,
    pageCount: merged.pageCount,
    hasDescription: Boolean(merged.description),
    reviewCount: merged.reviews.length,
  });

  return merged;
}

export function isBookPage(): boolean {
  return window.location.pathname.startsWith('/book/show/');
}
