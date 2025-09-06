

import axios from 'axios';
import { PostOptions, GeneratedPost } from '../types';

// For GitHub Pages, we'll need to use a deployed backend or mock data
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://aravindreddumpa-linkedinpostgenerator.hf.space' // Replace with your deployed backend URL
  : 'http://localhost:5000';

export interface ApiResponse {
  posts: GeneratedPost[];
  metadata: {
    sources: Array<{ title: string; url: string }>;
    latency: number;
    tokens: {
      input_tokens: number | null;
      output_tokens: number | null;
      total_tokens: number | null;
    };
  };
}

export async function generatePostsFromAPI(options: PostOptions): Promise<ApiResponse> {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/generate-posts`, {
      topic: options.topic,
      tone: options.tone,
      audience: options.audience,
      length: options.length,
      hashtagCount: options.hashtagCount,
      cta: options.cta,
      language: options.language,
      postCount: options.postCount
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || 'Failed to generate posts');
    }
    throw new Error('Network error occurred');
  }
}