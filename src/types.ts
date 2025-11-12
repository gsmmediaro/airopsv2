// TypeScript type definitions for the AI SEO CRM MVP

export interface Company {
  id: string;
  name: string;
}

export interface Keyword {
  id: string;
  companyId: string;
  keyword: string;
}

export type Platform = 'ChatGPT' | 'Perplexity' | 'Gemini';
export type Status = 'mentioned' | 'not mentioned' | 'cited';

export interface Result {
  keywordId: string;
  companyId: string;
  platform: Platform;
  status: Status;
  lastUpdated: Date;
}
