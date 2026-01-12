import { OPENAI_API_URL, OPENAI_MODEL } from '../shared/constants';
import type { BookData, AnalysisResult, CambridgeLevel } from '../shared/types';

const SYSTEM_PROMPT = `You are an expert in language education and the Common European Framework of Reference for Languages (CEFR). Your task is to estimate the English reading level required to comfortably read a book based on its metadata.

CEFR Levels for Reading:
- A1 (Beginner): Very short, simple texts. Familiar names, words, basic phrases. Children's picture books, very basic graded readers.
- A2 (Elementary): Short, simple texts. Common vocabulary, everyday language. Simple children's books, elementary graded readers.
- B1 (Intermediate): Texts on familiar matters. Standard language, clear structure. Young adult fiction, popular fiction with straightforward prose.
- B2 (Upper-Intermediate): Complex texts on concrete/abstract topics. Understands specialized articles. Most mainstream fiction, non-fiction for general audience.
- C1 (Advanced): Long, demanding texts. Implicit meaning, specialized language. Literary fiction, academic texts, complex non-fiction.
- C2 (Proficiency): Virtually all written forms including abstract, structurally complex texts. Classic literature, highly specialized texts.

Consider these factors in order of importance:
1. Genre and target audience (children's vs adult, literary vs popular)
2. Writing style complexity implied by description and genre
3. Subject matter complexity (everyday topics vs specialized/abstract)
4. Author's reputation for accessible vs complex prose
5. Page count as a secondary indicator of depth

Return ONLY valid JSON with no additional text.`;

function buildUserPrompt(bookData: BookData): string {
  const parts = [
    `Analyze this book and estimate its CEFR reading level:`,
    ``,
    `Title: ${bookData.title}`,
    `Author: ${bookData.author}`,
    `Genres: ${bookData.genres.join(', ') || 'Unknown'}`,
    `Page Count: ${bookData.pageCount || 'Unknown'}`,
    `Language: ${bookData.language || 'English'}`,
    `Publication Year: ${bookData.publicationYear || 'Unknown'}`,
    ``,
    `Description:`,
    bookData.description || 'No description available',
  ];

  if (bookData.reviews.length > 0) {
    parts.push('');
    parts.push('Sample Reviews (for context on prose style and complexity):');
    parts.push(bookData.reviews.slice(0, 2).join('\n---\n'));
  }

  parts.push('');
  parts.push('Respond with JSON only:');
  parts.push('{');
  parts.push('  "level": "A1" | "A2" | "B1" | "B2" | "C1" | "C2",');
  parts.push('  "confidence": "high" | "medium" | "low",');
  parts.push('  "reasoning": "Brief explanation (1-2 sentences)"');
  parts.push('}');

  return parts.join('\n');
}

const VALID_LEVELS: CambridgeLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export async function analyzeWithOpenAI(
  bookData: BookData,
  apiKey: string
): Promise<AnalysisResult> {
  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(bookData) },
      ],
      temperature: 0.3,
      max_tokens: 200,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.error?.message || `API error: ${response.status}`;
    throw new Error(errorMessage);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('Empty response from OpenAI');
  }

  let result: AnalysisResult;
  try {
    result = JSON.parse(content);
  } catch {
    throw new Error('Failed to parse OpenAI response');
  }

  if (!VALID_LEVELS.includes(result.level)) {
    throw new Error(`Invalid level: ${result.level}`);
  }

  if (!['high', 'medium', 'low'].includes(result.confidence)) {
    result.confidence = 'medium';
  }

  if (!result.reasoning) {
    result.reasoning = 'Analysis based on book metadata';
  }

  return result;
}
