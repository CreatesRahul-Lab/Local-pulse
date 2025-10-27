import { GoogleGenerativeAI } from '@google/generative-ai';
import { CredibilityScore } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface VerificationResult {
  credibility: CredibilityScore;
  summary: string;
}

export async function verifyArticle(
  title: string,
  content: string,
  source: string
): Promise<VerificationResult> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  const prompt = `You are an expert news verification AI. Analyze the following news article and provide:

1. A credibility score (0-100) based on:
   - Source reputation
   - Writing quality
   - Factual consistency
   - Presence of citations/sources
   - Sensationalism level

2. A verification status: "verified" (score >= 70), "unverified" (score 40-69), or "opinion" (score < 40 or clearly editorial)

3. Bias detection: "neutral", "emotional", "political", "left", or "right"

4. A brief reasoning (max 100 words)

5. A concise summary (50-100 words)

Article Details:
Title: ${title}
Source: ${source}
Content: ${content.substring(0, 2000)}

Respond ONLY in valid JSON format:
{
  "score": <number>,
  "status": "<verified|unverified|opinion>",
  "bias": "<neutral|emotional|political|left|right>",
  "reasoning": "<string>",
  "summary": "<string>"
}`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response (handle markdown code blocks)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from AI');
    }
    
    const parsed = JSON.parse(jsonMatch[0]);

    return {
      credibility: {
        score: parsed.score,
        status: parsed.status,
        bias: parsed.bias,
        reasoning: parsed.reasoning,
      },
      summary: parsed.summary,
    };
  } catch (error) {
    console.error('AI Verification Error:', error);
    // Fallback to unverified with neutral bias
    return {
      credibility: {
        score: 50,
        status: 'unverified',
        bias: 'neutral',
        reasoning: 'Verification service temporarily unavailable',
      },
      summary: content.substring(0, 150) + '...',
    };
  }
}

export async function generateDailyDigest(articles: Array<{ title: string; summary: string }>): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  const articlesText = articles
    .map((a, i) => `${i + 1}. ${a.title}\n   ${a.summary}`)
    .join('\n\n');

  const prompt = `Create a concise "Your City in 60 seconds" news digest from these articles. 
Make it engaging, informative, and exactly 60 seconds of reading time (about 150-200 words).
Use a friendly, newsworthy tone.

Articles:
${articlesText}

Generate a single paragraph digest that highlights the most important stories:`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Digest Generation Error:', error);
    return 'Daily digest temporarily unavailable. Please check back later.';
  }
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const model = genAI.getGenerativeModel({ model: 'embedding-001' });

  try {
    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    console.error('Embedding Generation Error:', error);
    return [];
  }
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}
