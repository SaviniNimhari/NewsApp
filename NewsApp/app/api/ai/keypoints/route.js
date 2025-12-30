import { NextResponse } from 'next/server';
import axios from 'axios';

function generateKeyPointsFallback(content) {
  const sentences = content
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 30 && s.length < 200);
  
  return sentences.slice(0, 5).map(s => s);
}

export async function POST(request) {
  try {
    const { content } = await request.json();

    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'Extract 5-7 key points from the article as a JSON array of strings.',
            },
            {
              role: 'user',
              content: `Extract key points from:\n\n${content}`,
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
      const keyPoints = JSON.parse(result);
      return NextResponse.json({ keyPoints, source: 'ai' });
    } catch (apiError) {
      const keyPoints = generateKeyPointsFallback(content);
      return NextResponse.json({ 
        keyPoints: keyPoints.length > 0 ? keyPoints : ['Article content available in full view'],
        source: 'fallback' 
      });
    }
  } catch (error) {
    console.error('Key Points Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate key points' },
      { status: 500 }
    );
  }
}
