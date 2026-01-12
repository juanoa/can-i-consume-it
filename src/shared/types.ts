export type CambridgeLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type Confidence = 'high' | 'medium' | 'low';

export interface BookData {
  title: string;
  author: string;
  description: string;
  genres: string[];
  pageCount: number | null;
  language: string;
  isbn: string | null;
  publicationYear: number | null;
  publisher: string | null;
  averageRating: number | null;
  ratingsCount: number | null;
  reviews: string[];
}

export interface AnalysisResult {
  level: CambridgeLevel;
  confidence: Confidence;
  reasoning: string;
}

export interface CacheEntry {
  result: AnalysisResult;
  timestamp: number;
  version: string;
}

export type BadgeStatus = 'loading' | 'success' | 'error';

export interface BadgeState {
  status: BadgeStatus;
  level?: CambridgeLevel;
  confidence?: Confidence;
  message?: string;
}

export interface AnalyzeBookMessage {
  type: 'ANALYZE_BOOK';
  payload: BookData;
}

export type AnalyzeBookResponse =
  | {
      success: true;
      result: AnalysisResult;
    }
  | {
      success: false;
      error: string;
    };

export type ExtensionMessage = AnalyzeBookMessage;
