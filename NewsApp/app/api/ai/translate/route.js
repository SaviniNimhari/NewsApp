import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request) {
  try {
    const { content, targetLanguage } = await request.json();

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'anthropic/claude-3.5-sonnet',
        messages: [
          {
            role: 'system',
            content: `You are a professional translator. Translate the following text to ${targetLanguage}. Maintain the tone and meaning.`,
          },
          {
            role: 'user',
            content: content,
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

    const translation = response.data.choices[0].message.content;

    return NextResponse.json({ translation });
  } catch (error) {
    console.error('Translation Error:', error);
    return NextResponse.json(
      { error: 'Failed to translate' },
      { status: 500 }
    );
  }
}
