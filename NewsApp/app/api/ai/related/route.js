import { NextResponse } from 'next/server';
import axios from 'axios';

function generateRelatedTopicsFallback(article) {
  const title = article.title;
  const source = article.source.name;
  
  return [
    `More news from ${source}`,
    `Latest updates on this topic`,
    `Similar stories in this category`,
    `Background information`,
    `Expert opinions and analysis`
  ];
}

export async function POST(request) {
  try {
    const { article } = await request.json();

    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'Generate 5 related topics or questions based on the article. Return as JSON array of strings.',
            },
            {
              role: 'user',
              content: `Article: "${article.title}"\n\n${article.description}`,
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
      const topics = JSON.parse(result);
      return NextResponse.json({ topics, source: 'ai' });
    } catch (apiError) {
      const topics = generateRelatedTopicsFallback(article);
      return NextResponse.json({ topics, source: 'fallback' });
    }
  } catch (error) {
    console.error('Related Topics Error:', error);
    return NextResponse.json(
      { error: 'Failed to get related topics' },
      { status: 500 }
    );
  }
}
