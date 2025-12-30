import { NextResponse } from 'next/server';
import axios from 'axios';

// Simple sentiment analysis fallback
function analyzeSentimentFallback(text) {
  const positiveWords = ['good', 'great', 'excellent', 'positive', 'success', 'win', 'up', 'high', 'rise', 'gain', 'profit', 'growth'];
  const negativeWords = ['bad', 'terrible', 'negative', 'fail', 'loss', 'down', 'low', 'fall', 'drop', 'decline', 'crisis'];
  
  const lowerText = text.toLowerCase();
  let positiveCount = 0;
  let negativeCount = 0;
  
  positiveWords.forEach(word => {
    if (lowerText.includes(word)) positiveCount++;
  });
  
  negativeWords.forEach(word => {
    if (lowerText.includes(word)) negativeCount++;
  });
  
  const total = positiveCount + negativeCount;
  const sentiment = positiveCount > negativeCount ? 'positive' : 
                   negativeCount > positiveCount ? 'negative' : 'neutral';
  const score = total > 0 ? Math.round((positiveCount / total) * 100) : 50;
  
  return {
    sentiment,
    score,
    explanation: `Based on keyword analysis: ${positiveCount} positive indicators, ${negativeCount} negative indicators.`,
    source: 'fallback'
  };
}

export async function POST(request) {
  try {
    const { text } = await request.json();

    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'You are a sentiment analysis expert. Analyze the sentiment and return a JSON object with: sentiment (positive/negative/neutral), score (0-100), and explanation.',
            },
            {
              role: 'user',
              content: `Analyze the sentiment of this text:\n\n${text}`,
            },
          ],
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const result = response.data.choices[0].message.content;
      const parsed = JSON.parse(result);
      return NextResponse.json({ ...parsed, source: 'ai' });
    } catch (apiError) {
      // Use fallback sentiment analysis
      const result = analyzeSentimentFallback(text);
      return NextResponse.json(result);
    }
  } catch (error) {
    console.error('Sentiment Analysis Error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze sentiment' },
      { status: 500 }
    );
  }
}
