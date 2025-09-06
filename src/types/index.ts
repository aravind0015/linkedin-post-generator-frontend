export interface PostOptions {
  topic: string;
  tone: string;
  audience: string;
  length: string;
  hashtags: boolean;
  hashtagCount: number;
  cta: string;
  language: string;
  postCount: number;
}

export interface GeneratedPost {
  id: string;
  content: string;
  engagement: string;
}