import React, { useState } from 'react';
import { Copy, Check, TrendingUp } from 'lucide-react';
import { GeneratedPost } from '../types';

interface PostCardProps {
  post: GeneratedPost;
  index: number;
}

export function PostCard({ post, index }: PostCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(post.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const characterCount = post.content.length;
  const isOptimalLength = characterCount >= 150 && characterCount <= 1300;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.01]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
            Option {index + 1}
          </span>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-medium">{post.engagement}</span>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-600">Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
          {post.content}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className={`font-medium ${isOptimalLength ? 'text-green-600' : 'text-amber-600'}`}>
          {characterCount} characters
        </span>
        <span className="text-gray-500">
          {isOptimalLength ? 'Optimal length ✓' : characterCount < 150 ? 'Consider adding more content' : 'Consider shortening'}
        </span>
      </div>
    </div>
  );
}