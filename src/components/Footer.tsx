import React from 'react';
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> for LinkedIn creators
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Generate professional LinkedIn posts that drive engagement and build your personal brand
          </p>
        </div>
      </div>
    </footer>
  );
}