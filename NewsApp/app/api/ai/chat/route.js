import { NextResponse } from 'next/server';
import axios from 'axios';

function generateChatFallback(article, question) {
  const lowerQuestion = question.toLowerCase();
  
  if (lowerQuestion.includes('what') || lowerQuestion.includes('summary')) {
    return `This article "${article.title}" is about: ${article.description}`;
  } else if (lowerQuestion.includes('who')) {
    return `The article is published by ${article.source.name}${article.author ? ` and written by ${article.author}` : ''}.`;
  } else if (lowerQuestion.includes('when')) {
    return `This article was published ${article.publishedAt}.`;
  } else if (lowerQuestion.includes('where')) {
    return `You can read the full article at ${article.source.name}.`;
  }
  
  return `I can help answer questions about this article. Try asking: "What is this about?", "Who wrote this?", or "When was this published?"`;
}

export async function POST(request) {
  try {
    const { article, question } = await request.json();

    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful AI assistant that answers questions about news articles accurately and concisely.',
            },
            {
              role: 'user',
              content: `Article: "${article.title}"\n\nContent: ${article.description}\n\nQuestion: ${question}`,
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

      const answer = response.data.choices[0].message.content;
      return NextResponse.json({ answer, source: 'ai' });
    } catch (apiError) {
      const answer = generateChatFallback(article, question);
      return NextResponse.json({ 
        answer, 
        source: 'fallback',
        message: 'AI assistant temporarily unavailable. Showing basic response.'
      });
    }
  } catch (error) {
    console.error('Chat Error:', error);
    return NextResponse.json(
      { error: 'Failed to get answer' },
      { status: 500 }
    );
  }
}
