'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ArticleCard } from '@/components/ArticleCard';
import { LocationDetector } from '@/components/LocationDetector';
import { Button } from '@/components/ui/button';
import { Article } from '@/types';
import type { GeoLocation } from '@/lib/utils/geolocation';
import { useSSE } from '@/lib/hooks/useSSE';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [filter, setFilter] = useState<'all' | 'verified' | 'unverified' | 'opinion'>('all');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [digest, setDigest] = useState<any>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  // SSE real-time updates
  const { isConnected, newArticle, newDigest } = useSSE(location?.city, location?.state);

  // Handle new article from SSE
  useEffect(() => {
    if (newArticle) {
      setArticles(prev => [newArticle, ...prev]);
    }
  }, [newArticle]);

  // Handle new digest from SSE
  useEffect(() => {
    if (newDigest) {
      setDigest(newDigest);
    }
  }, [newDigest]);

  // Listen for scraper completion (triggered by LocationDetector)
  useEffect(() => {
    function onScrapeComplete(e: any) {
      // Refresh feed and digest after scraper finishes
      if (location) {
        fetchArticles(1);
        fetchDigest();
      }
    }

    window.addEventListener('scrapeComplete', onScrapeComplete as EventListener);
    return () => window.removeEventListener('scrapeComplete', onScrapeComplete as EventListener);
  }, [location]);

  useEffect(() => {
    if (location) {
      fetchArticles();
      fetchDigest();
    }
  }, [location, filter]);

  const fetchArticles = async (pageNum = 1) => {
    if (!location?.state) return;

    setLoading(true);
    try {
      const params = new URLSearchParams({
        // Only filter by state to show regional news (not exact city match)
        state: location.state,
        page: pageNum.toString(),
        limit: '20',
      });

      if (filter !== 'all') {
        params.append('status', filter);
      }

      console.log('Fetching articles with params:', params.toString());

      const response = await fetch(`/api/articles?${params}`);
      const data = await response.json();

      if (pageNum === 1) {
        setArticles(data.articles || []);
      } else {
        setArticles(prev => [...prev, ...(data.articles || [])]);
      }

      setHasMore(data.pagination?.page < data.pagination?.pages);
      setPage(pageNum);
    } catch (error) {
      console.error('Failed to fetch articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDigest = async () => {
    if (!location?.state) return;

    try {
      const params = new URLSearchParams({
        // Also query digest by state only
        state: location.state,
      });

      const response = await fetch(`/api/digest?${params}`);
      if (response.ok) {
        const data = await response.json();
        setDigest(data.digest);
      }
    } catch (error) {
      console.error('Failed to fetch digest:', error);
    }
  };

  const handleVote = async (articleId: string, type: 'upvote' | 'downvote') => {
    try {
      const response = await fetch('/api/community/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ articleId, type }),
      });

      if (response.ok) {
        // Refresh articles to show updated vote counts
        fetchArticles(page);
      }
    } catch (error) {
      console.error('Vote failed:', error);
    }
  };

  const loadMore = () => {
    fetchArticles(page + 1);
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!session) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-600">LocalPulse</h1>
              <p className="text-gray-600 text-sm">Hyperlocal News, AI-Verified</p>
            </div>
            <div className="flex items-center gap-4">
              {/* Real-time connection indicator */}
              {location && (
                <div className="flex items-center gap-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <span className="text-gray-600">
                    {isConnected ? 'Live' : 'Offline'}
                  </span>
                </div>
              )}
              {/* User info */}
              <div className="flex items-center gap-3">
                {session.user?.image && (
                  <img src={session.user.image} alt="Profile" className="w-8 h-8 rounded-full" />
                )}
                <div className="text-sm">
                  <p className="font-medium text-gray-900">{session.user?.name}</p>
                  <button
                    onClick={() => router.push('/api/auth/signout')}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Location Detector */}
        <LocationDetector onLocationDetected={setLocation} />

        {/* Daily Digest */}
        {digest && (
          <div className="bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 mb-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-2">
              Your City in 60 Seconds ⚡
            </h2>
            <p className="text-sm opacity-90 mb-3">
              {new Date(digest.date).toLocaleDateString()} • {digest.articleCount} stories
            </p>
            <p className="leading-relaxed">{digest.summary}</p>
          </div>
        )}

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'verified' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('verified')}
          >
            ✓ Verified
          </Button>
          <Button
            variant={filter === 'unverified' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('unverified')}
          >
            ⚠ Unverified
          </Button>
          <Button
            variant={filter === 'opinion' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('opinion')}
          >
            💭 Opinion
          </Button>
        </div>

        {/* Articles Grid */}
        {loading && articles.length === 0 ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading news...</p>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-600">
              {location 
                ? 'No articles found for your location. Try changing the filter or check back later.'
                : 'Please enable location detection to see local news.'}
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 mb-6">
              {articles.map((article) => (
                <ArticleCard
                  key={article._id}
                  article={article}
                  onVote={handleVote}
                />
              ))}
            </div>

            {hasMore && (
              <div className="text-center">
                <Button
                  onClick={loadMore}
                  disabled={loading}
                  variant="outline"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </Button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>LocalPulse - AI-Powered Hyperlocal News Aggregator</p>
          <p className="mt-2">Built with Next.js, MongoDB, and Gemini AI</p>
        </div>
      </footer>
    </div>
  );
}
