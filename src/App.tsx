import React, { useState } from 'react';
import { Header } from './components/Header';
import { PostForm } from './components/PostForm';
import { PostResults } from './components/PostResults';
import { Footer } from './components/Footer';
import { generatePostsFromAPI } from './utils/apiClient';
import { PostOptions, GeneratedPost } from './types';

function App() {
  const [generatedPosts, setGeneratedPosts] = useState<GeneratedPost[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (options: PostOptions) => {
    setIsGenerating(true);
    setError(null);

    try {
      const result = await generatePostsFromAPI(options);
      setGeneratedPosts(result.posts);

      // Debug log
      console.log('Generation metadata:', result.metadata);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setGeneratedPosts([]);
    } finally {
      setIsGenerating(false);
    }

    // Smooth scroll to results
    setTimeout(() => {
      const resultsElement = document.querySelector('[data-results]');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <PostForm onGenerate={handleGenerate} isGenerating={isGenerating} />

        {error && (
          <div className="max-w-2xl mx-auto mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-center">
              <strong>Error:</strong> {error}
            </p>
            <p className="text-red-600 text-sm text-center mt-2">
              Make sure the Python backend is running on <code>http://localhost:5000</code>
            </p>
          </div>
        )}

        <div data-results>
          <PostResults posts={generatedPosts} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
