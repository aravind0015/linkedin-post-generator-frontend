import React from 'react';
import { PostCard } from './PostCard';
import { GeneratedPost } from '../types';
import { Sparkles } from 'lucide-react';

interface PostResultsProps {
  posts: GeneratedPost[];
}

export function PostResults({ posts }: PostResultsProps) {
  if (posts.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto mt-12">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">
            Your LinkedIn Post{posts.length > 1 ? 's' : ''}
          </h2> 
        </div>
        <p className="text-gray-600">
          {posts.length === 1 
            ? 'Ready to share with your network!' 
            : 'Choose your favorite and share it with your network!'
          }
        </p>
      </div>

      <div className="grid gap-6">
        {posts.map((post, index) => (
          <PostCard key={post.id} post={post} index={index} />
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Pro Tips for LinkedIn Success</h3>
        <ul className="text-blue-800 text-sm space-y-1">
          <li>• Post during peak hours (8-10 AM and 5-6 PM)</li>
          <li>• Engage with comments within the first hour</li>
          <li>• Use 3-7 relevant hashtags for maximum reach</li>
          <li>• Include a clear call-to-action to drive engagement</li>
        </ul>
      </div>
    </div>
  );
}