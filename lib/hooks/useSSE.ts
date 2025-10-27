'use client';

import { useEffect, useState } from 'react';

interface SSEMessage {
  type: 'connected' | 'new_article' | 'new_digest';
  clientId?: string;
  article?: any;
  digest?: any;
}

export function useSSE(city?: string, state?: string) {
  const [isConnected, setIsConnected] = useState(false);
  const [newArticle, setNewArticle] = useState<any>(null);
  const [newDigest, setNewDigest] = useState<any>(null);

  useEffect(() => {
    if (!city || !state) return;

    const eventSource = new EventSource(
      `/api/stream?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}`
    );

    eventSource.onopen = () => {
      console.log('SSE connected');
      setIsConnected(true);
    };

    eventSource.onmessage = (event) => {
      try {
        const data: SSEMessage = JSON.parse(event.data);

        switch (data.type) {
          case 'connected':
            console.log('Connected with client ID:', data.clientId);
            break;

          case 'new_article':
            console.log('New article received:', data.article);
            setNewArticle(data.article);
            // Show notification
            if (typeof window !== 'undefined' && 'Notification' in window) {
              if (Notification.permission === 'granted') {
                new Notification('New Local News', {
                  body: data.article.title,
                  icon: '/favicon.ico',
                });
              }
            }
            break;

          case 'new_digest':
            console.log('New digest received:', data.digest);
            setNewDigest(data.digest);
            break;

          default:
            console.log('Unknown message type:', data);
        }
      } catch (error) {
        console.error('Error parsing SSE message:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE error:', error);
      setIsConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
      setIsConnected(false);
    };
  }, [city, state]);

  return { isConnected, newArticle, newDigest };
}
