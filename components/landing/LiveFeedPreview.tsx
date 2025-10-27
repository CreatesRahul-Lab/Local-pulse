'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const sampleArticles = [
  {
    title: "Local Council Approves New Park Development",
    source: "Times of India",
    verified: true,
    time: "2 min ago"
  },
  {
    title: "Traffic Update: Road Closure on Main Street",
    source: "Tribune India",
    verified: true,
    time: "5 min ago"
  },
  {
    title: "Community Event: Weekend Farmers Market",
    source: "Indian Express",
    verified: true,
    time: "12 min ago"
  },
];

export function LiveFeedPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sampleArticles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Live Feed</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-gray-600">Real-time</span>
        </div>
      </div>

      <div className="space-y-3">
        {sampleArticles.map((article, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-lg border-2 transition-all duration-500 ${
              idx === currentIndex
                ? 'border-blue-500 bg-blue-50 scale-105'
                : 'border-gray-200 bg-white opacity-60'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {article.verified && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                      ✓ AI Verified
                    </span>
                  )}
                  <span className="text-xs text-gray-500">{article.time}</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{article.title}</h4>
                <p className="text-xs text-gray-600">{article.source}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <Link
          href="/signup"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          See what's happening in your city →
        </Link>
      </div>
    </div>
  );
}
