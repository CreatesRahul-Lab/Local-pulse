'use client';

import { Article } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

interface ArticleCardProps {
  article: Article;
  onVote?: (articleId: string, type: 'upvote' | 'downvote') => void;
}

export function ArticleCard({ article, onVote }: ArticleCardProps) {
  const [showFullSummary, setShowFullSummary] = useState(false);

  const credibilityColor = {
    verified: 'bg-green-100 text-green-800',
    unverified: 'bg-yellow-100 text-yellow-800',
    opinion: 'bg-blue-100 text-blue-800',
  }[article.credibility?.status || 'unverified'];

  const biasColor = {
    neutral: 'text-gray-600',
    emotional: 'text-orange-600',
    political: 'text-purple-600',
    left: 'text-blue-600',
    right: 'text-red-600',
  }[article.credibility?.bias || 'neutral'];

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-lg leading-tight line-clamp-2">
            <a 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              {article.title}
            </a>
          </CardTitle>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap text-sm">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${credibilityColor}`}>
            {article.credibility?.status || 'Unverified'}
          </span>
          
          {article.credibility?.score && (
            <span className="text-gray-500">
              Score: {article.credibility.score}/100
            </span>
          )}
          
          <span className={`text-xs ${biasColor}`}>
            {article.credibility?.bias || 'Neutral'}
          </span>
        </div>
      </CardHeader>

      {article.imageUrl && (
        <div className="px-6">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-48 object-cover rounded-md"
          />
        </div>
      )}

      <CardContent className="pt-4">
        <div className="text-sm text-gray-600 mb-3">
          <span className="font-medium">{article.source}</span>
          {article.author && <span> • {article.author}</span>}
          <span> • {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}</span>
        </div>

        {article.summary && (
          <div className="text-gray-700">
            <p className={!showFullSummary ? 'line-clamp-3' : ''}>
              {article.summary}
            </p>
            {article.summary.length > 150 && (
              <button
                onClick={() => setShowFullSummary(!showFullSummary)}
                className="text-blue-600 text-sm mt-1 hover:underline"
              >
                {showFullSummary ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}

        {article.credibility?.reasoning && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-gray-600 hover:text-gray-800">
              AI Analysis
            </summary>
            <p className="mt-2 text-gray-600 italic">
              {article.credibility.reasoning}
            </p>
          </details>
        )}
      </CardContent>

      <CardFooter className="pt-0 flex items-center justify-between border-t mt-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onVote?.(article._id, 'upvote')}
              className="hover:text-green-600"
            >
              ↑ {article.upvotes}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onVote?.(article._id, 'downvote')}
              className="hover:text-red-600"
            >
              ↓ {article.downvotes}
            </Button>
          </div>

          <div className="text-sm text-gray-500">
            💬 {article.commentCount} comments
          </div>
        </div>

        <div className="text-xs text-gray-500">
          📍 {article.location.city}, {article.location.state}
        </div>
      </CardFooter>
    </Card>
  );
}
