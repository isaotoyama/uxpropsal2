export interface User {
  id: string;
  email: string;
  name: string;
  language: 'en' | 'ja';
  role: 'user' | 'admin';
  searchHistory: SearchHistoryItem[];
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  language: 'en' | 'ja';
  timestamp: Date;
  resultsCount: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  titleJa: string;
  summary: string;
  summaryJa: string;
  content: string;
  contentJa: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: Date;
  relevanceScore?: number;
}

export interface SearchResult {
  articles: KnowledgeArticle[];
  totalResults: number;
  searchTime: number;
  suggestions?: string[];
}