import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request) {
  try {
    const { content } = await request.json();

    // Try OpenRouter API
    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'You are an expert news summarizer. Provide concise, accurate summaries that capture the key points. Use bullet points for clarity.',
            },
            {
              role: 'user',
              content: `Summarize this article in 3-5 bullet points:\n\n${content}`,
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

      const summary = response.data.choices[0].message.content;
      return NextResponse.json({ summary, source: 'ai' });
    } catch (apiError) {
      // Fallback to rule-based summarization
      const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 20);
      const summary = sentences.slice(0, 3).map((s, i) => `• ${s.trim()}`).join('\n');
      
      return NextResponse.json({ 
        summary: summary || '• Unable to generate summary. Please view the full article for details.',
        source: 'fallback',
        message: 'AI service unavailable. Showing basic summary.'
      });
    }
  } catch (error) {
    console.error('Summarization Error:', error);
    return NextResponse.json(
      { error: 'Failed to summarize article' },
      { status: 500 }
    );
  }
}
