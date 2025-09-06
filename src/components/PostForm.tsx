import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { PostOptions } from '../types';

interface PostFormProps {
  onGenerate: (options: PostOptions) => void;
  isGenerating: boolean;
}

export function PostForm({ onGenerate, isGenerating }: PostFormProps) {
  const [options, setOptions] = useState<PostOptions>({
    topic: '',
    tone: 'professional',
    audience: 'general',
    length: 'medium',
    hashtags: true,
    hashtagCount: 5,
    cta: 'Ask a question',
    language: 'English',
    postCount: 3
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (options.topic.trim()) {
      onGenerate(options);
    }
  };

  const updateOption = <K extends keyof PostOptions>(
    key: K,
    value: PostOptions[K]
  ) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">LinkedIn Post Generator</h1>
        <p className="text-gray-600">Create engaging LinkedIn content in seconds</p>
      </div>

      {/* Topic Input - Required */}
      <div className="mb-6">
        <label htmlFor="topic" className="block text-sm font-semibold text-gray-700 mb-2">
          Topic <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="topic"
          value={options.topic}
          onChange={(e) => updateOption('topic', e.target.value)}
          placeholder="e.g., Leadership in remote teams, AI in marketing, Career growth..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Tone */}
        <div>
          <label htmlFor="tone" className="block text-sm font-semibold text-gray-700 mb-2">
            Tone
          </label>
          <select
            id="tone"
            value={options.tone}
            onChange={(e) => updateOption('tone', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="inspirational">Inspirational</option>
            <option value="educational">Educational</option>
          </select>
        </div>

        {/* Audience */}
        <div>
          <label htmlFor="audience" className="block text-sm font-semibold text-gray-700 mb-2">
            Target Audience
          </label>
          <select
            id="audience"
            value={options.audience}
            onChange={(e) => updateOption('audience', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="general">General Professionals</option>
            <option value="executives">Executives</option>
            <option value="entrepreneurs">Entrepreneurs</option>
            <option value="managers">Managers</option>
            <option value="students">Students/New Grads</option>
            <option value="consultants">Consultants</option>
          </select>
        </div>

        {/* Length */}
        <div>
          <label htmlFor="length" className="block text-sm font-semibold text-gray-700 mb-2">
            Post Length
          </label>
          <select
            id="length"
            value={options.length}
            onChange={(e) => updateOption('length', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="short">Short (Quick read)</option>
            <option value="medium">Medium (Balanced)</option>
            <option value="long">Long (Deep dive)</option>
          </select>
        </div>

        {/* CTA */}
        <div>
          <label htmlFor="cta" className="block text-sm font-semibold text-gray-700 mb-2">
            Call to Action
          </label>
          <select
            id="cta"
            value={options.cta}
            onChange={(e) => updateOption('cta', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="Ask a question">Ask a question</option>
            <option value="Share experience">Share experience</option>
            <option value="Connect/Follow">Connect/Follow</option>
            <option value="Visit website">Visit website</option>
            <option value="No CTA">No CTA</option>
          </select>
        </div>

        {/* Number of Posts */}
        <div>
          <label htmlFor="postCount" className="block text-sm font-semibold text-gray-700 mb-2">
            Number of Posts
          </label>
          <select
            id="postCount"
            value={options.postCount}
            onChange={(e) => updateOption('postCount', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value={1}>1 Post</option>
            <option value={2}>2 Posts</option>
            <option value={3}>3 Posts</option>
            <option value={4}>4 Posts</option>
            <option value={5}>5 Posts</option>
          </select>
        </div>
      </div>

      {/* Additional Options */}
      <div className="flex flex-wrap gap-6 mb-8">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={options.hashtags}
            onChange={(e) => updateOption('hashtags', e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
          />
          <span className="text-sm font-medium text-gray-700">Include hashtags</span>
        </label>
        
        {options.hashtags && (
          <div className="flex items-center gap-2">
            <label htmlFor="hashtagCount" className="text-sm font-medium text-gray-700">
              Hashtag count:
            </label>
            <select
              id="hashtagCount"
              value={options.hashtagCount}
              onChange={(e) => updateOption('hashtagCount', parseInt(e.target.value))}
              className="px-3 py-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
              <option value={6}>6</option>
              <option value={7}>7</option>
            </select>
          </div>
        )}
      </div>

      {/* Generate Button */}
      <button
        type="submit"
        disabled={!options.topic.trim() || isGenerating}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating Posts...
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            Generate LinkedIn Post{options.postCount > 1 ? 's' : ''}
          </>
        )}
      </button>
    </form>
  );
}