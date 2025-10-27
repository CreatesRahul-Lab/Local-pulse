// Store active SSE connections
export const clients = new Map<string, ReadableStreamDefaultController>();

// Helper function to broadcast new articles to all connected clients
export function broadcastArticle(article: any) {
  const encoder = new TextEncoder();
  const data = JSON.stringify({
    type: 'new_article',
    article: {
      id: article._id,
      title: article.title,
      summary: article.summary,
      source: article.source,
      credibility: article.credibility,
      location: article.location,
      publishedAt: article.publishedAt,
    },
  });

  const message = encoder.encode(`data: ${data}\n\n`);

  // Send to all clients watching this location
  clients.forEach((controller, clientId) => {
    if (
      clientId.includes(article.location.city) ||
      clientId.includes(article.location.state)
    ) {
      try {
        controller.enqueue(message);
      } catch (error) {
        // Client disconnected, remove it
        clients.delete(clientId);
      }
    }
  });
}

// Broadcast digest updates
export function broadcastDigest(digest: any) {
  const encoder = new TextEncoder();
  const data = JSON.stringify({
    type: 'new_digest',
    digest: {
      summary: digest.summary,
      articleCount: digest.articleCount,
      date: digest.date,
      location: digest.location,
    },
  });

  const message = encoder.encode(`data: ${data}\n\n`);

  clients.forEach((controller, clientId) => {
    if (
      clientId.includes(digest.location.city) ||
      clientId.includes(digest.location.state)
    ) {
      try {
        controller.enqueue(message);
      } catch (error) {
        clients.delete(clientId);
      }
    }
  });
}
